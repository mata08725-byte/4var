/**
 * Modal Manager Module
 * Управление модальными окнами с доступностью и анимациями
 */

export class ModalManager {
  constructor(options = {}) {
    this.options = {
      openAttribute: 'data-modal-open',
      closeAttribute: 'data-modal-close',
      modalAttribute: 'data-modal',
      activeClass: 'modal--active',
      bodyLockClass: 'modal-open',
      ...options,
    };
    
    this.activeModals = [];
    this.previousFocus = null;
  }

  /**
   * Initialize modal manager
   */
  init() {
    this.setupOpenTriggers();
    this.setupCloseTriggers();
    this.setupKeyboardNavigation();
    this.setupClickOutside();
  }

  /**
   * Setup open triggers
   */
  setupOpenTriggers() {
    const openTriggers = document.querySelectorAll(`[${this.options.openAttribute}]`);
    
    openTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const modalId = trigger.getAttribute(this.options.openAttribute);
        this.open(modalId);
      });
    });
  }

  /**
   * Setup close triggers
   */
  setupCloseTriggers() {
    const closeTriggers = document.querySelectorAll(`[${this.options.closeAttribute}]`);
    
    closeTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        const modal = trigger.closest('.modal');
        if (modal) {
          this.close(modal.id);
        } else {
          this.closeAll();
        }
      });
    });
  }

  /**
   * Setup keyboard navigation
   */
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      if (this.activeModals.length === 0) return;
      
      // Close on Escape
      if (e.key === 'Escape') {
        e.preventDefault();
        this.close(this.activeModals[this.activeModals.length - 1]);
      }
      
      // Trap focus
      if (e.key === 'Tab') {
        this.trapFocus(e);
      }
    });
  }

  /**
   * Setup click outside to close
   */
  setupClickOutside() {
    document.querySelectorAll('.modal').forEach(modal => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('modal__overlay')) {
          this.close(modal.id);
        }
      });
    });
  }

  /**
   * Trap focus within modal
   */
  trapFocus(e) {
    const activeModal = document.querySelector(`.modal[aria-hidden="false"]`);
    if (!activeModal) return;
    
    const focusableElements = activeModal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];
    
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
   * Open modal
   */
  open(modalId) {
    const modal = document.getElementById(modalId);
    
    if (!modal || this.activeModals.includes(modalId)) {
      return;
    }
    
    // Store previous focus
    this.previousFocus = document.activeElement;
    
    // Add to active modals stack
    this.activeModals.push(modalId);
    
    // Show modal
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add(this.options.activeClass);
    
    // Lock body scroll
    document.body.classList.add(this.options.bodyLockClass);
    document.body.style.overflow = 'hidden';
    
    // Focus first focusable element
    setTimeout(() => {
      const firstFocusable = modal.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      firstFocusable?.focus();
    }, 100);
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('modal:opened', { detail: { modalId } }));
  }

  /**
   * Close modal
   */
  close(modalId) {
    const modal = document.getElementById(modalId);
    
    if (!modal || !this.activeModals.includes(modalId)) {
      return;
    }
    
    // Hide modal
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove(this.options.activeClass);
    
    // Remove from active modals stack
    this.activeModals = this.activeModals.filter(id => id !== modalId);
    
    // Restore body scroll if no more modals
    if (this.activeModals.length === 0) {
      document.body.classList.remove(this.options.bodyLockClass);
      document.body.style.overflow = '';
      
      // Restore focus
      this.previousFocus?.focus();
    }
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('modal:closed', { detail: { modalId } }));
  }

  /**
   * Close all modals
   */
  closeAll() {
    [...this.activeModals].reverse().forEach(modalId => {
      this.close(modalId);
    });
  }

  /**
   * Check if modal is open
   */
  isOpen(modalId) {
    return this.activeModals.includes(modalId);
  }

  /**
   * Get active modal count
   */
  getActiveCount() {
    return this.activeModals.length;
  }
}
