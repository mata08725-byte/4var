/**
 * Main JavaScript (без модулей)
 * Для открытия через file://
 */

// ============================================
// Theme Manager
// ============================================
class ThemeManager {
  constructor(storageKey = 'shchuchinsk-theme') {
    this.storageKey = storageKey;
    this.currentTheme = this.getSavedTheme() || this.getSystemPreference();
    this.htmlElement = document.documentElement;
  }

  async init() {
    this.applyTheme(this.currentTheme);
    this.setupThemeToggle();
  }

  getSavedTheme() {
    try { return localStorage.getItem(this.storageKey); } catch (e) { return null; }
  }

  getSystemPreference() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  applyTheme(theme) {
    this.htmlElement.setAttribute('data-theme', theme);
    this.currentTheme = theme;
  }

  toggle() {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(newTheme);
    this.saveTheme(newTheme);
  }

  saveTheme(theme) {
    try { localStorage.setItem(this.storageKey, theme); } catch (e) {}
  }

  setupThemeToggle() {
    document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
      btn.addEventListener('click', () => this.toggle());
    });
  }
}

// ============================================
// Mobile Menu
// ============================================
class MobileMenu {
  constructor() {
    this.isOpen = false;
  }

  init() {
    this.toggleButton = document.querySelector('[data-mobile-menu]');
    this.overlay = document.querySelector('[data-mobile-nav-overlay]');
    if (!this.toggleButton || !this.overlay) return;

    this.toggleButton.addEventListener('click', () => this.toggle());
    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) this.close();
    });
    this.overlay.querySelectorAll('.mobile-nav__link').forEach(link => {
      link.addEventListener('click', () => this.close());
    });
  }

  toggle() {
    this.isOpen ? this.close() : this.open();
  }

  open() {
    this.isOpen = true;
    this.toggleButton.setAttribute('aria-expanded', 'true');
    this.toggleButton.setAttribute('aria-label', 'Закрыть меню');
    this.overlay.setAttribute('aria-hidden', 'false');
    this.overlay.classList.add('mobile-nav-overlay--active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.isOpen = false;
    this.toggleButton.setAttribute('aria-expanded', 'false');
    this.toggleButton.setAttribute('aria-label', 'Открыть меню');
    this.overlay.setAttribute('aria-hidden', 'true');
    this.overlay.classList.remove('mobile-nav-overlay--active');
    document.body.style.overflow = '';
  }
}

// ============================================
// Smooth Scroll
// ============================================
class SmoothScroll {
  init() {
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor && anchor.getAttribute('href') !== '#') {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          const offset = 80;
          const position = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top: position, behavior: 'smooth' });
        }
      }
    });
  }
}

// ============================================
// Header Scroll
// ============================================
class HeaderScroll {
  init() {
    const header = document.querySelector('[data-header]');
    if (!header) return;
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 100) {
        header.classList.add('header--scrolled');
      } else {
        header.classList.remove('header--scrolled');
      }
    }, { passive: true });
  }
}

// ============================================
// Filter System
// ============================================
class FilterSystem {
  init() {
    const buttons = document.querySelectorAll('[data-filter]');
    if (buttons.length === 0) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('filter-btn--active'));
        btn.classList.add('filter-btn--active');
        
        const filter = btn.getAttribute('data-filter');
        document.querySelectorAll('[data-category]').forEach(item => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }
}

// ============================================
// Modal Manager
// ============================================
class ModalManager {
  init() {
    document.querySelectorAll('[data-modal-open]').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const modalId = trigger.getAttribute('data-modal-open');
        document.getElementById(modalId)?.classList.add('modal--active');
        document.getElementById(modalId)?.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });

    document.querySelectorAll('[data-modal-close]').forEach(trigger => {
      trigger.addEventListener('click', () => {
        const modal = trigger.closest('.modal');
        if (modal) {
          modal.classList.remove('modal--active');
          modal.setAttribute('aria-hidden', 'true');
          document.body.style.overflow = '';
        }
      });
    });
  }
}

// ============================================
// Intersection Animations
// ============================================
class IntersectionAnimations {
  constructor() {
    this.revealObserver = null;
    this.counterObserver = null;
  }

  init() {
    this.setupRevealAnimation();
    this.setupCounterAnimation();
  }

  setupRevealAnimation() {
    const revealElements = document.querySelectorAll('.reveal');
    if (revealElements.length === 0) return;

    this.revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal--active');
          this.revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => this.revealObserver.observe(el));
  }

  setupCounterAnimation() {
    const counters = document.querySelectorAll('[data-count]');
    if (counters.length === 0) return;

    this.counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          this.counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => this.counterObserver.observe(counter));
  }

  animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, 16);
  }
}

// ============================================
// Form Validator
// ============================================
class FormValidator {
  init() {
    document.querySelectorAll('form[novalidate]').forEach(form => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (this.validate(form)) {
          alert('Форма успешно отправлена!');
          form.reset();
        }
      });

      form.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('blur', () => this.validateField(input));
      });
    });
  }

  validate(form) {
    let valid = true;
    form.querySelectorAll('[required]').forEach(input => {
      if (!input.value.trim()) {
        this.setError(input, 'Заполните это поле');
        valid = false;
      } else {
        this.clearError(input);
      }
    });
    return valid;
  }

  validateField(field) {
    if (field.hasAttribute('required') && !field.value.trim()) {
      this.setError(field, 'Заполните это поле');
    } else {
      this.clearError(field);
    }
  }

  setError(field, message) {
    const group = field.closest('.form-group');
    if (group) {
      group.classList.add('form-group--error');
      const errorEl = group.querySelector('[data-error]');
      if (errorEl) errorEl.textContent = message;
    }
  }

  clearError(field) {
    const group = field.closest('.form-group');
    if (group) {
      group.classList.remove('form-group--error');
      const errorEl = group.querySelector('[data-error]');
      if (errorEl) errorEl.textContent = '';
    }
  }
}

// ============================================
// Language Switcher
// ============================================
class LanguageSwitcher {
  constructor() {
    this.currentLang = 'ru';
  }

  init() {
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        this.setLanguage(lang);
      });
    });
  }

  setLanguage(lang) {
    this.currentLang = lang;
    document.documentElement.setAttribute('lang', lang);
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.classList.toggle('lang-switcher__btn--active', btn.getAttribute('data-lang') === lang);
      btn.setAttribute('aria-current', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
  }
}

// ============================================
// Booking Wizard (упрощённый)
// ============================================
class BookingWizard {
  constructor() {
    this.currentStep = 1;
    this.totalSteps = 5;
  }

  init() {
    const wizard = document.querySelector('.booking-wizard');
    if (!wizard) return;

    wizard.querySelectorAll('[data-wizard-next]').forEach(btn => {
      btn.addEventListener('click', () => this.nextStep());
    });

    wizard.querySelectorAll('[data-wizard-prev]').forEach(btn => {
      btn.addEventListener('click', () => this.prevStep());
    });

    this.updateStep(1);
  }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
      this.updateStep(this.currentStep);
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.updateStep(this.currentStep);
    }
  }

  updateStep(step) {
    document.querySelectorAll('.booking-wizard__step').forEach((s, i) => {
      s.classList.toggle('booking-wizard__step--active', i + 1 === step);
    });
    document.querySelectorAll('.booking-wizard__panel').forEach((p, i) => {
      p.classList.toggle('booking-wizard__panel--active', i + 1 === step);
      p.hidden = i + 1 !== step;
    });
  }
}

// ============================================
// Initialize App
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loaded');

  new ThemeManager().init();
  new MobileMenu().init();
  new SmoothScroll().init();
  new HeaderScroll().init();
  new FilterSystem().init();
  new ModalManager().init();
  new IntersectionAnimations().init();
  new FormValidator().init();
  new LanguageSwitcher().init();
  new BookingWizard().init();
});
