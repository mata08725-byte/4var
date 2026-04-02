/**
 * Smooth Scroll Module
 * Плавная прокрутка к якорям с учётом header и доступности
 */

export class SmoothScroll {
  constructor(options = {}) {
    this.options = {
      offset: 80, // Header height offset
      duration: 600,
      easing: 'easeInOutCubic',
      ...options,
    };
    
    this.headerOffset = this.options.offset;
  }

  /**
   * Initialize smooth scroll
   */
  init() {
    this.setupEventListeners();
    this.updateHeaderOffset();
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Handle anchor links
    document.addEventListener('click', (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      
      if (anchor && anchor.getAttribute('href') !== '#') {
        e.preventDefault();
        const targetId = anchor.getAttribute('href');
        this.scrollTo(targetId);
      }
    });
    
    // Update offset on resize
    window.addEventListener('resize', () => this.updateHeaderOffset());
  }

  /**
   * Update header offset dynamically
   */
  updateHeaderOffset() {
    const header = document.querySelector('[data-header]');
    if (header) {
      this.headerOffset = header.offsetHeight + 20;
    }
  }

  /**
   * Scroll to element by selector
   */
  scrollTo(selector, customOffset = 0) {
    const target = document.querySelector(selector);
    
    if (!target) {
      console.warn(`SmoothScroll: Element "${selector}" not found`);
      return;
    }
    
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
    const offset = customOffset || this.headerOffset;
    const scrollToPosition = targetPosition - offset;
    
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      window.scrollTo({
        top: scrollToPosition,
        behavior: 'auto',
      });
    } else {
      this.smoothScrollTo(scrollToPosition);
    }
    
    // Update URL hash without scrolling
    history.pushState(null, null, selector);
    
    // Set focus for accessibility
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }

  /**
   * Smooth scroll animation
   */
  smoothScrollTo(targetPosition) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const startTime = performance.now();
    
    const animate = (currentTime) => {
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / this.options.duration, 1);
      const ease = this.easingFunctions[this.options.easing](progress);
      
      window.scrollTo(0, startPosition + distance * ease);
      
      if (timeElapsed < this.options.duration) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }

  /**
   * Easing functions
   */
  easingFunctions = {
    linear: (t) => t,
    easeInQuad: (t) => t * t,
    easeOutQuad: (t) => t * (2 - t),
    easeInOutQuad: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
    easeInCubic: (t) => t * t * t,
    easeOutCubic: (t) => (--t) * t * t + 1,
    easeInOutCubic: (t) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
    easeInQuart: (t) => t * t * t * t,
    easeOutQuart: (t) => 1 - (--t) * t * t * t,
    easeInOutQuart: (t) => t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t,
    easeInQuint: (t) => t * t * t * t * t,
    easeOutQuint: (t) => 1 + (--t) * t * t * t * t,
    easeInOutQuint: (t) => t < 0.5 ? 16 * t * t * t * t * t : 1 + 16 * (--t) * t * t * t * t,
    easeOutElastic: (t) => {
      const c4 = (2 * Math.PI) / 3;
      return t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * c4) + 1;
    },
    easeOutExpo: (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
  };

  /**
   * Scroll to top
   */
  scrollToTop() {
    this.scrollTo(0);
  }

  /**
   * Scroll to specific position
   */
  scrollToPosition(position) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      window.scrollTo({ top: position, behavior: 'auto' });
    } else {
      this.smoothScrollTo(position);
    }
  }
}
