/**
 * Header Scroll Module
 * Изменение стиля хедера при прокрутке
 */

export class HeaderScroll {
  constructor(options = {}) {
    this.options = {
      scrolledClass: 'header--scrolled',
      hiddenClass: 'header--hidden',
      scrollThreshold: 100,
      hideOnScroll: false,
      ...options,
    };
    
    this.header = null;
    this.lastScrollY = 0;
    this.ticking = false;
  }

  /**
   * Initialize header scroll behavior
   */
  init() {
    this.header = document.querySelector('[data-header]');
    
    if (!this.header) {
      return;
    }
    
    this.setupEventListeners();
    this.checkScroll();
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Use passive listener for better scroll performance
    window.addEventListener('scroll', () => this.onScroll(), { passive: true, capture: false });
    
    // Handle resize
    window.addEventListener('resize', () => {
      this.lastScrollY = window.pageYOffset;
    });
  }

  /**
   * Scroll event handler with requestAnimationFrame
   */
  onScroll() {
    if (!this.ticking) {
      window.requestAnimationFrame(() => {
        this.checkScroll();
        this.ticking = false;
      });
      this.ticking = true;
    }
  }

  /**
   * Check scroll position and update header
   */
  checkScroll() {
    const currentScrollY = window.pageYOffset;
    
    // Add/remove scrolled class
    if (currentScrollY > this.options.scrollThreshold) {
      this.header.classList.add(this.options.scrolledClass);
    } else {
      this.header.classList.remove(this.options.scrolledClass);
    }
    
    // Hide/show on scroll if enabled
    if (this.options.hideOnScroll) {
      if (currentScrollY > this.lastScrollY && currentScrollY > this.options.scrollThreshold) {
        this.header.classList.add(this.options.hiddenClass);
      } else {
        this.header.classList.remove(this.options.hiddenClass);
      }
    }
    
    this.lastScrollY = currentScrollY;
  }

  /**
   * Show header
   */
  show() {
    this.header?.classList.remove(this.options.hiddenClass);
  }

  /**
   * Hide header
   */
  hide() {
    this.header?.classList.add(this.options.hiddenClass);
  }

  /**
   * Enable hide on scroll
   */
  enableHideOnScroll() {
    this.options.hideOnScroll = true;
  }

  /**
   * Disable hide on scroll
   */
  disableHideOnScroll() {
    this.options.hideOnScroll = false;
    this.show();
  }
}
