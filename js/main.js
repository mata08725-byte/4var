/**
 * Main JavaScript Module
 * Санаторий Щучинск — Официальный сайт
 * Vanilla ES2022+ с модульной архитектурой
 */

// ============================================
// IMPORTS
// ============================================
import { ThemeManager } from './modules/theme.js';
import { MobileMenu } from './modules/mobileMenu.js';
import { SmoothScroll } from './modules/smoothScroll.js';
import { HeaderScroll } from './modules/headerScroll.js';
import { FilterSystem } from './modules/filterSystem.js';
import { ModalManager } from './modules/modalManager.js';
import { BookingWizard } from './modules/bookingWizard.js';
import { FormValidator } from './modules/formValidator.js';
import { LanguageSwitcher } from './modules/languageSwitcher.js';
import { IntersectionAnimations } from './modules/intersectionAnimations.js';
import { CounterAnimation } from './modules/counterAnimation.js';
import { ParallaxEffect } from './modules/parallax.js';

// ============================================
// APP CONFIGURATION
// ============================================
const AppConfig = {
  debug: false,
  animations: {
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    parallax: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  },
  breakpoints: {
    mobile: 639,
    tablet: 1023,
    desktop: 1024,
  },
  storage: {
    themeKey: 'shchuchinsk-theme',
    langKey: 'shchuchinsk-lang',
    bookingDraftKey: 'shchuchinsk-booking-draft',
  },
};

// ============================================
// CORE APPLICATION CLASS
// ============================================
class SanatoriumApp {
  constructor(config) {
    this.config = config;
    this.modules = {};
    this.isInitialized = false;
  }

  /**
   * Initialize all modules
   */
  async init() {
    if (this.isInitialized) {
      this.log('Application already initialized');
      return;
    }

    try {
      this.log('Initializing application...');
      
      // Initialize core modules
      await this.initModules();
      
      // Add loaded class to body
      document.body.classList.add('loaded');
      
      // Setup event listeners
      this.setupEventListeners();
      
      // Load saved state
      this.loadSavedState();
      
      this.isInitialized = true;
      this.log('Application initialized successfully');
      
      // Dispatch custom event
      window.dispatchEvent(new CustomEvent('app:initialized', { detail: { config: this.config } }));
      
    } catch (error) {
      this.error('Failed to initialize application:', error);
    }
  }

  /**
   * Initialize all modules
   */
  async initModules() {
    this.log('Initializing modules...');

    // Theme Manager
    this.modules.theme = new ThemeManager(this.config.storage.themeKey);
    await this.modules.theme.init();

    // Language Switcher
    this.modules.language = new LanguageSwitcher(this.config.storage.langKey);
    await this.modules.language.init();

    // Mobile Menu
    this.modules.mobileMenu = new MobileMenu();
    this.modules.mobileMenu.init();

    // Smooth Scroll
    this.modules.smoothScroll = new SmoothScroll();
    this.modules.smoothScroll.init();

    // Header Scroll
    this.modules.headerScroll = new HeaderScroll();
    this.modules.headerScroll.init();

    // Filter System
    this.modules.filter = new FilterSystem();
    this.modules.filter.init();

    // Modal Manager
    this.modules.modal = new ModalManager();
    this.modules.modal.init();

    // Booking Wizard
    this.modules.bookingWizard = new BookingWizard(this.config.storage.bookingDraftKey);
    this.modules.bookingWizard.init();

    // Form Validator
    this.modules.formValidator = new FormValidator();
    this.modules.formValidator.init();

    // Intersection Animations
    if (!this.config.animations.reducedMotion) {
      this.modules.intersectionAnimations = new IntersectionAnimations();
      this.modules.intersectionAnimations.init();
    }

    // Counter Animation
    this.modules.counterAnimation = new CounterAnimation();
    this.modules.counterAnimation.init();

    // Parallax Effect
    if (this.config.animations.parallax) {
      this.modules.parallax = new ParallaxEffect();
      this.modules.parallax.init();
    }

    this.log('All modules initialized');
  }

  /**
   * Setup global event listeners
   */
  setupEventListeners() {
    // Handle visibility change (save state on tab switch)
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        this.saveState();
      }
    });

    // Handle before unload (save booking draft)
    window.addEventListener('beforeunload', () => {
      this.saveState();
    });

    // Handle online/offline status
    window.addEventListener('online', () => this.handleOnlineStatus(true));
    window.addEventListener('offline', () => this.handleOnlineStatus(false));

    // Handle resize (debounced)
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        this.handleResize();
      }, 250);
    });

    // Handle keyboard navigation
    document.addEventListener('keydown', (e) => this.handleKeyboardNavigation(e));
  }

  /**
   * Load saved state from localStorage
   */
  loadSavedState() {
    // Theme and language are loaded by their respective modules
    this.log('Saved state loaded');
  }

  /**
   * Save current state to localStorage
   */
  saveState() {
    // Save booking draft if wizard is open
    if (this.modules.bookingWizard) {
      this.modules.bookingWizard.saveDraft();
    }
    this.log('State saved');
  }

  /**
   * Handle resize events
   */
  handleResize() {
    this.log('Window resized');
    window.dispatchEvent(new CustomEvent('app:resize'));
  }

  /**
   * Handle online/offline status
   */
  handleOnlineStatus(isOnline) {
    this.log(`Connection status: ${isOnline ? 'online' : 'offline'}`);
    window.dispatchEvent(new CustomEvent('app:connection', { detail: { isOnline } }));
  }

  /**
   * Handle keyboard navigation
   */
  handleKeyboardNavigation(e) {
    // Escape key closes modals
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal[aria-hidden="false"]');
      if (activeModal && this.modules.modal) {
        this.modules.modal.closeAll();
      }
    }
  }

  /**
   * Logging utility
   */
  log(...args) {
    if (this.config.debug) {
      console.log('[SanatoriumApp]', ...args);
    }
  }

  /**
   * Error logging utility
   */
  error(...args) {
    console.error('[SanatoriumApp]', ...args);
  }

  /**
   * Get module by name
   */
  getModule(name) {
    return this.modules[name] || null;
  }

  /**
   * Check if module exists
   */
  hasModule(name) {
    return name in this.modules;
  }
}

// ============================================
// INITIALIZE APPLICATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  const app = new SanatoriumApp(AppConfig);
  app.init();

  // Expose app globally for debugging (in development only)
  if (AppConfig.debug) {
    window.sanatoriumApp = app;
  }
});

// ============================================
// SERVICE WORKER REGISTRATION (Optional)
// ============================================
if ('serviceWorker' in navigator && !AppConfig.debug) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('ServiceWorker registration successful:', registration.scope);
      })
      .catch((error) => {
        console.log('ServiceWorker registration failed:', error);
      });
  });
}

// ============================================
// PERFORMANCE MONITORING (Optional)
// ============================================
if ('PerformanceObserver' in window) {
  // Monitor LCP
  const lcpObserver = new PerformanceObserver((entryList) => {
    const entries = entryList.getEntries();
    const lastEntry = entries[entries.length - 1];
    console.log('LCP:', lastEntry.startTime);
  });
  
  try {
    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
  } catch (e) {
    // LCP not supported
  }

  // Monitor CLS
  const clsObserver = new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (!entry.hadRecentInput) {
        console.log('CLS:', entry.value);
      }
    }
  });
  
  try {
    clsObserver.observe({ entryTypes: ['layout-shift'] });
  } catch (e) {
    // CLS not supported
  }

  // Monitor INP
  const inpObserver = new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      console.log('INP:', entry.duration);
    }
  });
  
  try {
    inpObserver.observe({ entryTypes: ['interaction'] });
  } catch (e) {
    // INP not supported
  }
}
