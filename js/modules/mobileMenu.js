/**
 * Mobile Menu Module
 * Управление мобильным меню с анимациями и доступностью
 */

export class MobileMenu {
  constructor() {
    this.isOpen = false;
    this.toggleButton = null;
    this.overlay = null;
    this.nav = null;
    this.links = [];
    this.previousFocus = null;
  }

  /**
   * Initialize mobile menu
   */
  init() {
    this.toggleButton = document.querySelector('[data-mobile-menu]');
    this.overlay = document.querySelector('[data-mobile-nav-overlay]');
    this.nav = this.overlay?.querySelector('.mobile-nav');
    
    if (!this.toggleButton || !this.overlay) {
      return;
    }

    this.links = Array.from(this.overlay.querySelectorAll('.mobile-nav__link'));
    
    this.setupEventListeners();
    this.setupKeyboardNavigation();
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Toggle button click
    this.toggleButton.addEventListener('click', () => this.toggle());
    
    // Close on overlay click
    this.overlay.addEventListener('click', (e) => {
      if (e.target === this.overlay) {
        this.close();
      }
    });
    
    // Close on link click
    this.links.forEach(link => {
      link.addEventListener('click', () => this.close());
    });
    
    // Handle swipe to close (touch devices)
    this.setupTouchHandling();
  }

  /**
   * Setup keyboard navigation
   */
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;
      
      // Close on Escape
      if (e.key === 'Escape') {
        this.close();
        return;
      }
      
      // Trap focus within menu
      if (e.key === 'Tab') {
        this.trapFocus(e);
      }
    });
  }

  /**
   * Trap focus within mobile menu
   */
  trapFocus(e) {
    const firstFocusable = this.links[0];
    const lastFocusable = this.links[this.links.length - 1];
    
    if (e.shiftKey) {
      if (document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable.focus();
      }
    } else {
      if (document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable.focus();
      }
    }
  }

  /**
   * Setup touch handling for swipe gestures
   */
  setupTouchHandling() {
    let touchStartY = 0;
    let touchEndY = 0;
    
    this.nav.addEventListener('touchstart', (e) => {
      touchStartY = e.touches[0].clientY;
    }, { passive: true });
    
    this.nav.addEventListener('touchmove', (e) => {
      touchEndY = e.touches[0].clientY;
    }, { passive: true });
    
    this.nav.addEventListener('touchend', () => {
      const swipeThreshold = 100;
      const deltaY = touchEndY - touchStartY;
      
      // Swipe down to close
      if (deltaY > swipeThreshold) {
        this.close();
      }
    }, { passive: true });
  }

  /**
   * Toggle menu open/close
   */
  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  /**
   * Open mobile menu
   */
  open() {
    if (this.isOpen) return;
    
    this.previousFocus = document.activeElement;
    this.isOpen = true;
    
    // Update toggle button state
    this.toggleButton.setAttribute('aria-expanded', 'true');
    this.toggleButton.setAttribute('aria-label', 'Закрыть меню');
    
    // Show overlay and nav
    this.overlay.setAttribute('aria-hidden', 'false');
    this.overlay.classList.add('mobile-nav-overlay--active');
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    // Focus first link
    setTimeout(() => {
      this.links[0]?.focus();
    }, 100);
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('mobileMenu:opened'));
  }

  /**
   * Close mobile menu
   */
  close() {
    if (!this.isOpen) return;
    
    this.isOpen = false;
    
    // Update toggle button state
    this.toggleButton.setAttribute('aria-expanded', 'false');
    this.toggleButton.setAttribute('aria-label', 'Открыть меню');
    
    // Hide overlay and nav
    this.overlay.setAttribute('aria-hidden', 'true');
    this.overlay.classList.remove('mobile-nav-overlay--active');
    
    // Restore body scroll
    document.body.style.overflow = '';
    
    // Restore focus
    this.previousFocus?.focus();
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('mobileMenu:closed'));
  }

  /**
   * Check if menu is open
   */
  isOpen() {
    return this.isOpen;
  }
}
