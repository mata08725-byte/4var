/**
 * Intersection Animations Module
 * Анимации при прокрутке с использованием Intersection Observer
 */

export class IntersectionAnimations {
  constructor(options = {}) {
    this.options = {
      rootMargin: '0px 0px -100px 0px',
      threshold: 0.1,
      animationClass: 'animate-on-scroll',
      visibleClass: 'is-visible',
      once: true, // Animate only once
      ...options,
    };
    
    this.observer = null;
    this.observedElements = new Set();
  }

  /**
   * Initialize intersection observer
   */
  init() {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      // Skip animations for users who prefer reduced motion
      document.querySelectorAll(`.${this.options.animationClass}`).forEach(el => {
        el.classList.add(this.options.visibleClass);
      });
      return;
    }
    
    this.setupObserver();
    this.observeElements();
  }

  /**
   * Setup Intersection Observer
   */
  setupObserver() {
    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      {
        rootMargin: this.options.rootMargin,
        threshold: this.options.threshold,
      }
    );
  }

  /**
   * Handle intersection events
   */
  handleIntersection(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        this.onElementVisible(entry.target);
        
        if (this.options.once) {
          this.observer.unobserve(entry.target);
        }
      } else if (!this.options.once) {
        this.onElementHidden(entry.target);
      }
    });
  }

  /**
   * Element becomes visible
   */
  onElementVisible(element) {
    element.classList.add(this.options.visibleClass);
    
    // Add stagger delay if data-delay attribute exists
    const delay = element.getAttribute('data-delay');
    if (delay) {
      element.style.transitionDelay = `${delay}ms`;
    }
    
    // Dispatch custom event
    element.dispatchEvent(new CustomEvent('element:visible', { bubbles: true }));
  }

  /**
   * Element becomes hidden
   */
  onElementHidden(element) {
    element.classList.remove(this.options.visibleClass);
    
    // Dispatch custom event
    element.dispatchEvent(new CustomEvent('element:hidden', { bubbles: true }));
  }

  /**
   * Observe elements
   */
  observeElements() {
    const elements = document.querySelectorAll(`.${this.options.animationClass}`);
    
    elements.forEach(element => {
      if (!this.observedElements.has(element)) {
        this.observer.observe(element);
        this.observedElements.add(element);
      }
    });
  }

  /**
   * Observe a specific element
   */
  observe(element) {
    if (element && !this.observedElements.has(element)) {
      this.observer.observe(element);
      this.observedElements.add(element);
    }
  }

  /**
   * Unobserve a specific element
   */
  unobserve(element) {
    if (element) {
      this.observer.unobserve(element);
      this.observedElements.delete(element);
    }
  }

  /**
   * Unobserve all elements
   */
  unobserveAll() {
    this.observedElements.forEach(element => {
      this.observer.unobserve(element);
    });
    this.observedElements.clear();
  }

  /**
   * Disconnect observer
   */
  disconnect() {
    this.observer?.disconnect();
    this.observedElements.clear();
  }

  /**
   * Refresh observer (re-observe all elements)
   */
  refresh() {
    this.disconnect();
    this.setupObserver();
    this.observeElements();
  }

  /**
   * Add animation on scroll class to elements
   */
  static addAnimationClass(selector, options = {}) {
    const elements = document.querySelectorAll(selector);
    
    elements.forEach((element, index) => {
      element.classList.add('animate-on-scroll');
      
      if (options.stagger) {
        element.setAttribute('data-delay', options.stagger * index);
      }
    });
  }
}

/**
 * Preset animation configurations
 */
IntersectionAnimations.presets = {
  fadeIn: {
    class: 'animate-on-scroll',
    visibleClass: 'animate-fadeIn',
  },
  fadeInUp: {
    class: 'animate-on-scroll',
    visibleClass: 'animate-fadeInUp',
  },
  fadeInDown: {
    class: 'animate-on-scroll',
    visibleClass: 'animate-fadeInDown',
  },
  fadeInLeft: {
    class: 'animate-on-scroll',
    visibleClass: 'animate-fadeInLeft',
  },
  fadeInRight: {
    class: 'animate-on-scroll',
    visibleClass: 'animate-fadeInRight',
  },
  scaleIn: {
    class: 'animate-on-scroll',
    visibleClass: 'animate-scaleIn',
  },
};
