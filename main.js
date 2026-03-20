/* ============================================
   PORTAL DA EDUCAÇÃO - JavaScript Global
   ============================================ */

// ============================================
// Navbar Behavior
// ============================================
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.nav-mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  // Sticky scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
    updateScrollTopBtn();
    updateReadingProgress();
  });

  // Mobile toggle
  mobileToggle?.addEventListener('click', () => {
    navMenu?.classList.toggle('open');
    const icon = mobileToggle.querySelector('i');
    if (navMenu?.classList.contains('open')) {
      icon.className = 'fas fa-times';
    } else {
      icon.className = 'fas fa-bars';
    }
  });

  // Mobile dropdown toggles
  document.querySelectorAll('.nav-link.has-dropdown').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth <= 1024) {
        e.preventDefault();
        const navItem = link.closest('.nav-item');
        navItem.classList.toggle('open');
      }
    });
  });

  // Mark active page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ============================================
// Search Overlay
// ============================================
function initSearch() {
  const searchBtns = document.querySelectorAll('[data-search-toggle]');
  const overlay = document.querySelector('.search-overlay');
  const closeBtn = overlay?.querySelector('.search-close');
  const searchInput = overlay?.querySelector('input');

  searchBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      overlay?.classList.add('active');
      setTimeout(() => searchInput?.focus(), 300);
    });
  });

  closeBtn?.addEventListener('click', () => {
    overlay?.classList.remove('active');
  });

  overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      overlay?.classList.remove('active');
    }
  });

  // Search submit
  searchInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value.trim();
      if (query) {
        overlay.classList.remove('active');
        // In a real app, redirect to search results
        showToast(`Buscando por: "${query}"`, 'info');
      }
    }
  });
}

// ============================================
// Language Toggle (PT/EN)
// ============================================
const translations = {
  pt: {
    'nav.home': 'Início',
    'nav.series': 'Séries',
    'nav.subjects': 'Matérias',
    'nav.videos': 'Videoaulas',
    'nav.exercises': 'Exercícios',
    'nav.exams': 'Provas',
    'nav.enem': 'ENEM',
    'nav.english': 'English',
    'nav.login': 'Entrar',
    'nav.register': 'Cadastrar-se',
  },
  en: {
    'nav.home': 'Home',
    'nav.series': 'Grades',
    'nav.subjects': 'Subjects',
    'nav.videos': 'Video Lessons',
    'nav.exercises': 'Exercises',
    'nav.exams': 'Exams',
    'nav.enem': 'ENEM',
    'nav.english': 'English',
    'nav.login': 'Login',
    'nav.register': 'Sign Up',
  }
};

let currentLang = localStorage.getItem('pe_lang') || 'pt';

function initLanguageToggle() {
  const langBtn = document.querySelector('.lang-toggle');
  if (!langBtn) return;

  updateLangUI();

  langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'pt' ? 'en' : 'pt';
    localStorage.setItem('pe_lang', currentLang);
    updateLangUI();
    showToast(currentLang === 'pt' ? 'Idioma: Português 🇧🇷' : 'Language: English 🇺🇸', 'success');
  });
}

function updateLangUI() {
  const langBtn = document.querySelector('.lang-toggle span');
  if (langBtn) {
    langBtn.textContent = currentLang === 'pt' ? 'PT' : 'EN';
  }

  // Update all elements with data-lang keys
  document.querySelectorAll('[data-lang]').forEach(el => {
    const key = el.getAttribute('data-lang');
    const t = translations[currentLang];
    if (t && t[key]) {
      el.textContent = t[key];
    }
  });
}

// ============================================
// Scroll to Top
// ============================================
function updateScrollTopBtn() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;
  if (window.scrollY > 400) {
    btn.classList.add('visible');
  } else {
    btn.classList.remove('visible');
  }
}

function initScrollTop() {
  const btn = document.getElementById('scroll-top');
  btn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============================================
// Reading Progress Bar
// ============================================
function updateReadingProgress() {
  const bar = document.getElementById('reading-progress');
  if (!bar) return;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (window.scrollY / total) * 100;
  bar.style.width = `${Math.min(progress, 100)}%`;
}

// ============================================
// Scroll Reveal (Intersection Observer)
// ============================================
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

// ============================================
// Animated Counters
// ============================================
function animateCounter(el, target, duration = 2000, prefix = '', suffix = '') {
  let start = 0;
  const step = target / (duration / 16);

  function update() {
    start += step;
    if (start >= target) {
      el.textContent = prefix + target.toLocaleString('pt-BR') + suffix;
      return;
    }
    el.textContent = prefix + Math.floor(start).toLocaleString('pt-BR') + suffix;
    requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (counters.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-counter'));
        const suffix = el.getAttribute('data-suffix') || '';
        const prefix = el.getAttribute('data-prefix') || '';
        animateCounter(el, target, 2000, prefix, suffix);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ============================================
// Tabs
// ============================================
function initTabs() {
  document.querySelectorAll('.tabs-nav').forEach(tabsNav => {
    const tabBtns = tabsNav.querySelectorAll('.tab-btn');
    const tabsContainer = tabsNav.closest('[data-tabs]') || tabsNav.parentElement;
    const tabPanes = tabsContainer.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');

        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanes.forEach(p => p.classList.remove('active'));

        btn.classList.add('active');
        tabsContainer.querySelector(`#tab-${target}`)?.classList.add('active');
      });
    });
  });
}

// ============================================
// Toast Notifications
// ============================================
function showToast(message, type = 'info', duration = 3000) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.style.cssText = `
      position: fixed;
      bottom: 5rem;
      right: 1.5rem;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    `;
    document.body.appendChild(container);
  }

  const colors = {
    success: { bg: '#2ECC71', icon: 'fa-check-circle' },
    error:   { bg: '#E74C3C', icon: 'fa-times-circle' },
    info:    { bg: '#0057D8', icon: 'fa-info-circle' },
    warning: { bg: '#F39C12', icon: 'fa-exclamation-circle' }
  };

  const c = colors[type] || colors.info;
  const toast = document.createElement('div');
  toast.style.cssText = `
    background: ${c.bg};
    color: white;
    padding: 0.85rem 1.25rem;
    border-radius: 10px;
    font-family: 'Poppins', sans-serif;
    font-weight: 500;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    animation: slideInRight 0.3s ease;
    min-width: 250px;
    max-width: 350px;
  `;
  toast.innerHTML = `<i class="fas ${c.icon}"></i> ${message}`;

  // Add animation keyframes once
  if (!document.getElementById('toast-style')) {
    const style = document.createElement('style');
    style.id = 'toast-style';
    style.textContent = `
      @keyframes slideInRight {
        from { opacity: 0; transform: translateX(30px); }
        to   { opacity: 1; transform: translateX(0); }
      }
    `;
    document.head.appendChild(style);
  }

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

// ============================================
// Filters (generic)
// ============================================
function initFilters() {
  const filterSelects = document.querySelectorAll('[data-filter-select]');
  const filterInput = document.querySelector('[data-filter-input]');
  const filterTargets = document.querySelectorAll('[data-filter-item]');

  function applyFilters() {
    const activeFilters = {};
    filterSelects.forEach(sel => {
      const key = sel.getAttribute('data-filter-select');
      activeFilters[key] = sel.value;
    });
    const searchTerm = filterInput?.value.toLowerCase() || '';

    filterTargets.forEach(item => {
      let show = true;

      // Check filters
      Object.entries(activeFilters).forEach(([key, value]) => {
        if (value && item.getAttribute(`data-${key}`) !== value) {
          show = false;
        }
      });

      // Check search
      if (searchTerm) {
        const text = item.textContent.toLowerCase();
        if (!text.includes(searchTerm)) show = false;
      }

      item.style.display = show ? '' : 'none';
    });
  }

  filterSelects.forEach(sel => sel.addEventListener('change', applyFilters));
  filterInput?.addEventListener('input', applyFilters);
}

// ============================================
// Modal
// ============================================
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function initModals() {
  // Open modal buttons
  document.querySelectorAll('[data-modal-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      openModal(btn.getAttribute('data-modal-open'));
    });
  });

  // Close modal buttons
  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });

  // Click outside to close
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  });
}

// ============================================
// Smooth Scroll for anchor links
// ============================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

// ============================================
// Tooltip
// ============================================
function initTooltips() {
  document.querySelectorAll('[data-tooltip]').forEach(el => {
    el.style.position = 'relative';
    el.style.cursor = 'pointer';

    el.addEventListener('mouseenter', () => {
      const tip = document.createElement('div');
      tip.className = 'tooltip-popup';
      tip.textContent = el.getAttribute('data-tooltip');
      tip.style.cssText = `
        position: absolute;
        bottom: calc(100% + 8px);
        left: 50%;
        transform: translateX(-50%);
        background: #111;
        color: #fff;
        padding: 0.4rem 0.8rem;
        border-radius: 6px;
        font-size: 0.78rem;
        white-space: nowrap;
        z-index: 9999;
        pointer-events: none;
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      `;
      el.appendChild(tip);
    });

    el.addEventListener('mouseleave', () => {
      el.querySelector('.tooltip-popup')?.remove();
    });
  });
}

// ============================================
// ENEM Countdown Timer
// ============================================
function initCountdown(targetDate, elementId) {
  const el = document.getElementById(elementId);
  if (!el) return;

  function update() {
    const now = new Date().getTime();
    const target = new Date(targetDate).getTime();
    const diff = target - now;

    if (diff <= 0) {
      el.innerHTML = '<span>O ENEM já aconteceu!</span>';
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    el.innerHTML = `
      <div class="countdown-item"><span class="countdown-num">${String(days).padStart(3,'0')}</span><span class="countdown-label">Dias</span></div>
      <div class="countdown-sep">:</div>
      <div class="countdown-item"><span class="countdown-num">${String(hours).padStart(2,'0')}</span><span class="countdown-label">Horas</span></div>
      <div class="countdown-sep">:</div>
      <div class="countdown-item"><span class="countdown-num">${String(minutes).padStart(2,'0')}</span><span class="countdown-label">Min</span></div>
      <div class="countdown-sep">:</div>
      <div class="countdown-item"><span class="countdown-num">${String(seconds).padStart(2,'0')}</span><span class="countdown-label">Seg</span></div>
    `;
  }

  update();
  setInterval(update, 1000);
}

// ============================================
// Initialize All
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initSearch();
  initLanguageToggle();
  initScrollTop();
  initScrollReveal();
  initCounters();
  initTabs();
  initFilters();
  initModals();
  initSmoothScroll();
  initTooltips();
});
