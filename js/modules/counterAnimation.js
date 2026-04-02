/**
 * Counter Animation Module
 * Анимация счётчиков (статистика, цены, etc.)
 */

export class CounterAnimation {
  constructor(options = {}) {
    this.options = {
      duration: 2000,
      easing: 'easeOutExpo',
      selector: '[data-count]',
      once: true,
      ...options,
    };
    
    this.observer = null;
    this.animatedElements = new Set();
  }

  /**
   * Initialize counter animations
   */
  init() {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // Show final values immediately
      document.querySelectorAll(this.options.selector).forEach(el => {
        const target = parseInt(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        el.textContent = target + suffix;
      });
      return;
    }
    
    this.setupObserver();
  }

  /**
   * Setup Intersection Observer
   */
  setupObserver() {
    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      {
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.5,
      }
    );
    
    const elements = document.querySelectorAll(this.options.selector);
    elements.forEach(el => this.observer.observe(el));
  }

  /**
   * Handle intersection
   */
  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        this.animateCounter(entry.target);
        
        if (this.options.once) {
          this.observer.unobserve(entry.target);
        }
      }
    });
  }

  /**
   * Animate counter
   */
  animateCounter(element) {
    if (this.animatedElements.has(element)) {
      return;
    }
    
    this.animatedElements.add(element);
    
    const target = parseInt(element.getAttribute('data-count')) || 0;
    const suffix = element.getAttribute('data-suffix') || '';
    const prefix = element.getAttribute('data-prefix') || '';
    const duration = parseInt(element.getAttribute('data-duration')) || this.options.duration;
    const start = 0;
    const startTime = performance.now();
    
    const easeFunctions = {
      linear: (t) => t,
      easeInQuad: (t) => t * t,
      easeOutQuad: (t) => t * (2 - t),
      easeInOutQuad: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
      easeInCubic: (t) => t * t * t,
      easeOutCubic: (t) => (--t) * t * t + 1,
      easeInOutCubic: (t) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
      easeOutExpo: (t) => t === 1 ? 1 : 1 - Math.pow(2, -10 * t),
    };
    
    const easing = easeFunctions[this.options.easing] || easeFunctions.easeOutExpo;
    
    const animate = (currentTime) => {
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const easedProgress = easing(progress);
      
      const currentValue = Math.floor(start + (target - start) * easedProgress);
      element.textContent = prefix + currentValue.toLocaleString() + suffix;
      
      if (timeElapsed < duration) {
        requestAnimationFrame(animate);
      } else {
        element.textContent = prefix + target.toLocaleString() + suffix;
        element.dispatchEvent(new CustomEvent('counter:complete', { 
          detail: { value: target } 
        }));
      }
    };
    
    requestAnimationFrame(animate);
  }

  /**
   * Animate a specific element
   */
  animate(element) {
    this.animateCounter(element);
  }

  /**
   * Reset counter to zero
   */
  reset(element) {
    const prefix = element.getAttribute('data-prefix') || '';
    const suffix = element.getAttribute('data-suffix') || '';
    element.textContent = prefix + '0' + suffix;
    this.animatedElements.delete(element);
  }

  /**
   * Reset all counters
   */
  resetAll() {
    const elements = document.querySelectorAll(this.options.selector);
    elements.forEach(el => this.reset(el));
  }

  /**
   * Refresh counters (re-animate)
   */
  refresh() {
    this.animatedElements.clear();
    
    if (this.observer) {
      this.observer.disconnect();
      this.setupObserver();
    }
  }
}

/**
 * Number format utilities
 */
CounterAnimation.format = {
  /**
   * Format number with thousands separator
   */
  withThousands: (num, locale = 'ru-RU') => {
    return num.toLocaleString(locale);
  },
  
  /**
   * Format as currency
   */
  asCurrency: (num, currency = 'KZT', locale = 'ru-RU') => {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
    }).format(num);
  },
  
  /**
   * Format with abbreviation (K, M, B)
   */
  abbreviated: (num) => {
    if (num >= 1000000000) {
      return (num / 1000000000).toFixed(1) + 'B';
    }
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  },
  
  /**
   * Format with decimal places
   */
  withDecimals: (num, decimals = 2, locale = 'ru-RU') => {
    return num.toLocaleString(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  },
};
