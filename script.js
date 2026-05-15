const toast = document.getElementById('toast');
let toastTimer = null;

const showToast = (message) => {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove('toast-hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('toast-hidden');
  }, 2600);
};

const scrollToSection = (sectionId) => {
  const target = document.getElementById(sectionId);
  if (!target) return;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const actionHandlers = {
  'upload-nav': () => scrollToSection('upload'),
  'upload': () => {
    const fileInput = document.getElementById('projectUploadInput');
    if (fileInput) {
      fileInput.click();
    } else {
      showToast('Upload flow is ready.');
    }
  },
  'browse': () => scrollToSection('projects'),
  'sign-in': () => showToast('Sign in is not configured yet.'),
  'add-project': () => showToast('Add Project is currently a demo placeholder.'),
  'contact': () => {
    scrollToSection('contact');
    showToast('Contact form coming soon.');
  }
};

const initButtons = () => {
  document.querySelectorAll('[data-action]').forEach((button) => {
    button.addEventListener('click', (event) => {
      const action = event.currentTarget.dataset.action;
      if (action && actionHandlers[action]) {
        actionHandlers[action]();
      }
    });
  });
};

const initNavLinks = () => {
  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = event.currentTarget.getAttribute('href');
      if (href && href.startsWith('#')) {
        event.preventDefault();
        const sectionId = href.substring(1);
        scrollToSection(sectionId);
      }
    });
  });
};

const initSearch = () => {
  const searchInput = document.querySelector('.hero-search-input');
  if (!searchInput) return;
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      const query = searchInput.value.trim();
      showToast(query ? `Searching for “${query}”...` : 'Enter a search term to begin.');
    }
  });
};

const initUploadInput = () => {
  const uploadInput = document.getElementById('projectUploadInput');
  if (!uploadInput) return;
  uploadInput.addEventListener('change', (event) => {
    const file = event.target.files?.[0];
    if (file) {
      showToast(`Selected file: ${file.name}`);
    }
  });
};

const init = () => {
  initButtons();
  initNavLinks();
  initSearch();
  initUploadInput();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
