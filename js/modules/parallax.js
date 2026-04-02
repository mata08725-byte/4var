/**
 * Parallax Effect Module
 * Параллакс-эффекты с GPU-ускорением и оптимизацией
 */

export class ParallaxEffect {
  constructor(options = {}) {
    this.options = {
      selector: '[data-parallax]',
      speed: 0.5,
      smoothness: 0.1,
      disabledOnMobile: true,
      ...options,
    };
    
    this.elements = [];
    this.currentY = 0;
    this.targetY = 0;
    this.rafId = null;
    this.isEnabled = false;
  }

  /**
   * Initialize parallax effect
   */
  init() {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      return;
    }
    
    // Check if mobile and disabled on mobile
    if (this.options.disabledOnMobile && window.innerWidth < 768) {
      return;
    }
    
    this.collectElements();
    
    if (this.elements.length > 0) {
      this.isEnabled = true;
      this.setupEventListeners();
      this.animate();
    }
  }

  /**
   * Collect parallax elements
   */
  collectElements() {
    const parallaxElements = document.querySelectorAll(this.options.selector);
    
    parallaxElements.forEach(el => {
      const speed = parseFloat(el.getAttribute('data-parallax-speed')) || this.options.speed;
      const direction = el.getAttribute('data-parallax-direction') || 'vertical';
      const axis = el.getAttribute('data-parallax-axis') || 'y';
      
      this.elements.push({
        element: el,
        speed: speed,
        direction: direction,
        axis: axis,
        yPos: 0,
        xPos: 0,
        rect: el.getBoundingClientRect(),
      });
      
      // Set initial transform
      el.style.willChange = 'transform';
      el.style.transform = 'translate3d(0, 0, 0)';
    });
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Scroll with passive listener
    window.addEventListener('scroll', () => this.onScroll(), { passive: true });
    
    // Resize handler
    window.addEventListener('resize', () => this.onResize());
    
    // Mouse movement parallax (optional)
    document.addEventListener('mousemove', (e) => this.onMouseMove(e));
  }

  /**
   * Scroll handler
   */
  onScroll() {
    this.targetY = window.pageYOffset;
  }

  /**
   * Resize handler
   */
  onResize() {
    // Update element rects
    this.elements.forEach(el => {
      el.rect = el.element.getBoundingClientRect();
    });
  }

  /**
   * Mouse move handler for subtle mouse parallax
   */
  onMouseMove(e) {
    const mouseX = e.clientX / window.innerWidth - 0.5;
    const mouseY = e.clientY / window.innerHeight - 0.5;
    
    this.elements.forEach(el => {
      if (el.direction === 'mouse' || el.direction === 'both') {
        const moveX = mouseX * 30 * el.speed;
        const moveY = mouseY * 30 * el.speed;
        
        el.targetX = moveX;
        el.targetY = moveY;
      }
    });
  }

  /**
   * Animation loop with smooth interpolation
   */
  animate() {
    if (!this.isEnabled) return;
    
    // Smooth interpolation (lerp)
    this.currentY += (this.targetY - this.currentY) * this.options.smoothness;
    
    // Update each element
    this.elements.forEach(el => {
      let transformY = 0;
      let transformX = 0;
      
      // Scroll-based parallax
      if (el.axis === 'y' || el.axis === 'both') {
        transformY = this.currentY * el.speed;
        
        // Invert direction if needed
        if (el.direction === 'reverse' || el.direction === 'both') {
          transformY = -transformY;
        }
      }
      
      // Mouse-based parallax
      if (el.direction === 'mouse' || el.direction === 'both') {
        if (el.targetX !== undefined) transformX += el.targetX;
        if (el.targetY !== undefined) transformY += el.targetY;
      }
      
      // Apply transform with GPU acceleration
      el.element.style.transform = `translate3d(${transformX}px, ${transformY}px, 0)`;
    });
    
    // Continue animation loop
    this.rafId = requestAnimationFrame(() => this.animate());
  }

  /**
   * Stop animation
   */
  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.isEnabled = false;
  }

  /**
   * Start animation
   */
  start() {
    if (!this.isEnabled && this.elements.length > 0) {
      this.isEnabled = true;
      this.animate();
    }
  }

  /**
   * Destroy parallax and cleanup
   */
  destroy() {
    this.stop();
    
    // Remove transforms
    this.elements.forEach(el => {
      el.element.style.transform = '';
      el.element.style.willChange = '';
    });
    
    this.elements = [];
  }

  /**
   * Refresh elements
   */
  refresh() {
    this.destroy();
    this.init();
  }

  /**
   * Add parallax element dynamically
   */
  addElement(element, options = {}) {
    const speed = options.speed || this.options.speed;
    const direction = options.direction || 'vertical';
    const axis = options.axis || 'y';
    
    this.elements.push({
      element: element,
      speed: speed,
      direction: direction,
      axis: axis,
      yPos: 0,
      xPos: 0,
      rect: element.getBoundingClientRect(),
    });
    
    element.style.willChange = 'transform';
    element.style.transform = 'translate3d(0, 0, 0)';
    
    if (!this.isEnabled) {
      this.start();
    }
  }

  /**
   * Remove parallax element
   */
  removeElement(element) {
    const index = this.elements.findIndex(el => el.element === element);
    
    if (index !== -1) {
      this.elements[index].element.style.transform = '';
      this.elements[index].element.style.willChange = '';
      this.elements.splice(index, 1);
    }
  }
}

/**
 * Parallax preset configurations
 */
ParallaxEffect.presets = {
  subtle: {
    speed: 0.2,
    smoothness: 0.1,
  },
  medium: {
    speed: 0.5,
    smoothness: 0.1,
  },
  strong: {
    speed: 0.8,
    smoothness: 0.15,
  },
  hero: {
    speed: 0.3,
    smoothness: 0.05,
    disabledOnMobile: true,
  },
};

/**
 * Quick setup for hero parallax layers
 */
ParallaxEffect.setupHero = (containerSelector) => {
  const container = document.querySelector(containerSelector);
  
  if (!container) return;
  
  const layers = container.querySelectorAll('.hero__layer');
  
  layers.forEach((layer, index) => {
    const speed = 0.1 + (index * 0.15);
    layer.setAttribute('data-parallax', '');
    layer.setAttribute('data-parallax-speed', speed.toString());
  });
};
