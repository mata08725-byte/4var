/**
 * Booking Wizard Module
 * Многошаговая форма бронирования с валидацией и сохранением черновика
 */

export class BookingWizard {
  constructor(draftStorageKey = 'shchuchinsk-booking-draft') {
    this.storageKey = draftStorageKey;
    this.currentStep = 1;
    this.totalSteps = 5;
    this.data = {
      checkIn: null,
      checkOut: null,
      adults: 2,
      children: 0,
      program: null,
      room: null,
      guest: {
        name: '',
        phone: '',
        email: '',
        comment: '',
      },
    };
    
    this.wizard = null;
    this.steps = [];
    this.panels = [];
  }

  /**
   * Initialize booking wizard
   */
  init() {
    this.wizard = document.querySelector('.booking-wizard');
    
    if (!this.wizard) {
      return;
    }
    
    this.steps = Array.from(this.wizard.querySelectorAll('[data-step]'));
    this.panels = Array.from(this.wizard.querySelectorAll('.booking-wizard__panel'));
    
    this.loadDraft();
    this.setupEventListeners();
    this.setupQuantityControls();
    this.updateStep(1);
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Step navigation buttons
    const nextButtons = this.wizard.querySelectorAll('[data-wizard-next]');
    const prevButtons = this.wizard.querySelectorAll('[data-wizard-prev]');
    const submitButton = this.wizard.querySelector('[data-wizard-submit]');
    
    nextButtons.forEach(btn => {
      btn.addEventListener('click', () => this.nextStep());
    });
    
    prevButtons.forEach(btn => {
      btn.addEventListener('click', () => this.prevStep());
    });
    
    // Step indicators click
    this.steps.forEach(step => {
      step.addEventListener('click', () => {
        const stepNumber = parseInt(step.getAttribute('data-step'));
        if (stepNumber < this.currentStep) {
          this.updateStep(stepNumber);
        }
      });
    });
    
    // Form submission
    if (submitButton) {
      submitButton.addEventListener('click', (e) => {
        e.preventDefault();
        this.submit();
      });
    }
    
    // Date picker
    this.setupDatePicker();
    
    // Program selection
    this.setupProgramSelection();
    
    // Room selection
    this.setupRoomSelection();
  }

  /**
   * Setup quantity controls
   */
  setupQuantityControls() {
    const quantityControls = this.wizard.querySelectorAll('[data-quantity]');
    
    quantityControls.forEach(control => {
      const minusBtn = control.querySelector('.quantity-control__btn--minus');
      const plusBtn = control.querySelector('.quantity-control__btn--plus');
      const valueEl = control.querySelector('[data-value]');
      
      let value = parseInt(valueEl.textContent) || 0;
      
      minusBtn?.addEventListener('click', () => {
        if (value > 0) {
          value--;
          valueEl.textContent = value;
          this.saveDraft();
        }
      });
      
      plusBtn?.addEventListener('click', () => {
        value++;
        valueEl.textContent = value;
        this.saveDraft();
      });
    });
  }

  /**
   * Setup date picker
   */
  setupDatePicker() {
    const checkInInput = document.getElementById('checkin-date');
    const checkOutInput = document.getElementById('checkout-date');
    
    if (!checkInInput || !checkOutInput) return;
    
    // Simple date selection (in production, use a proper date picker library)
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    checkInInput.value = this.formatDate(today);
    checkOutInput.value = this.formatDate(tomorrow);
    
    checkInInput.addEventListener('change', (e) => {
      this.data.checkIn = e.target.value;
      this.saveDraft();
    });
    
    checkOutInput.addEventListener('change', (e) => {
      this.data.checkOut = e.target.value;
      this.saveDraft();
    });
  }

  /**
   * Setup program selection
   */
  setupProgramSelection() {
    const programButtons = this.wizard.querySelectorAll('[data-select-program]');
    
    programButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const programId = btn.getAttribute('data-select-program');
        this.data.program = programId;
        this.saveDraft();
        
        // Visual feedback
        programButtons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  }

  /**
   * Setup room selection
   */
  setupRoomSelection() {
    const roomButtons = this.wizard.querySelectorAll('[data-select-room]');
    
    roomButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const roomId = btn.getAttribute('data-select-room');
        this.data.room = roomId;
        this.saveDraft();
        
        // Visual feedback
        roomButtons.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  }

  /**
   * Go to next step
   */
  async nextStep() {
    // Validate current step
    const isValid = await this.validateStep(this.currentStep);
    
    if (!isValid) {
      return;
    }
    
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
      this.updateStep(this.currentStep);
      this.saveDraft();
    }
  }

  /**
   * Go to previous step
   */
  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.updateStep(this.currentStep);
      this.saveDraft();
    }
  }

  /**
   * Update step UI
   */
  updateStep(stepNumber) {
    // Update step indicators
    this.steps.forEach((step, index) => {
      const stepNum = index + 1;
      
      if (stepNum === stepNumber) {
        step.classList.add('booking-wizard__step--active');
        step.setAttribute('aria-selected', 'true');
        step.setAttribute('tabindex', '0');
      } else {
        step.classList.remove('booking-wizard__step--active');
        step.setAttribute('aria-selected', 'false');
        step.setAttribute('tabindex', '-1');
      }
    });
    
    // Update panels
    this.panels.forEach((panel, index) => {
      const stepNum = index + 1;
      
      if (stepNum === stepNumber) {
        panel.classList.add('booking-wizard__panel--active');
        panel.hidden = false;
      } else {
        panel.classList.remove('booking-wizard__panel--active');
        panel.hidden = true;
      }
    });
    
    // Update navigation buttons
    const prevBtn = this.wizard.querySelector('[data-wizard-prev]');
    const nextBtn = this.wizard.querySelector('[data-wizard-next]');
    const submitBtn = this.wizard.querySelector('[data-wizard-submit]');
    
    if (prevBtn) {
      prevBtn.disabled = stepNumber === 1;
    }
    
    if (nextBtn && submitBtn) {
      if (stepNumber === this.totalSteps) {
        nextBtn.hidden = true;
        submitBtn.hidden = false;
        this.updateSummary();
      } else {
        nextBtn.hidden = false;
        submitBtn.hidden = true;
      }
    }
    
    // Focus panel heading for accessibility
    const activePanel = this.panels.find((_, i) => i + 1 === stepNumber);
    const heading = activePanel?.querySelector('h3');
    heading?.focus();
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('wizard:stepChanged', { 
      detail: { step: stepNumber, total: this.totalSteps } 
    }));
  }

  /**
   * Validate current step
   */
  async validateStep(stepNumber) {
    switch (stepNumber) {
      case 1:
        // Validate dates
        if (!this.data.checkIn || !this.data.checkOut) {
          this.showError('Пожалуйста, выберите даты заезда и выезда');
          return false;
        }
        break;
      case 2:
        // Validate program
        if (!this.data.program) {
          this.showError('Пожалуйста, выберите программу лечения');
          return false;
        }
        break;
      case 3:
        // Validate room
        if (!this.data.room) {
          this.showError('Пожалуйста, выберите номер');
          return false;
        }
        break;
      case 4:
        // Validate guest data
        if (!this.data.guest.name || !this.data.guest.phone || !this.data.guest.email) {
          this.showError('Пожалуйста, заполните все обязательные поля');
          return false;
        }
        break;
    }
    return true;
  }

  /**
   * Update booking summary
   */
  updateSummary() {
    const datesEl = document.querySelector('[data-summary="dates"]');
    const guestsEl = document.querySelector('[data-summary="guests"]');
    const programEl = document.querySelector('[data-summary="program"]');
    const roomEl = document.querySelector('[data-summary="room"]');
    const totalEl = document.querySelector('[data-summary="total"]');
    
    if (datesEl) {
      datesEl.textContent = `${this.data.checkIn} — ${this.data.checkOut}`;
    }
    
    if (guestsEl) {
      guestsEl.textContent = `${this.data.adadults} взр., ${this.data.children} дет.`;
    }
    
    if (programEl) {
      programEl.textContent = `Программа #${this.data.program}`;
    }
    
    if (roomEl) {
      roomEl.textContent = `Номер #${this.data.room}`;
    }
    
    if (totalEl) {
      // Calculate total (placeholder logic)
      const basePrice = 25000;
      const nights = this.calculateNights();
      totalEl.textContent = `${(basePrice * nights).toLocaleString('ru-RU')} ₸`;
    }
  }

  /**
   * Calculate number of nights
   */
  calculateNights() {
    if (!this.data.checkIn || !this.data.checkOut) return 1;
    
    const checkIn = new Date(this.data.checkIn);
    const checkOut = new Date(this.data.checkOut);
    const diffTime = Math.abs(checkOut - checkIn);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays || 1;
  }

  /**
   * Save draft to localStorage
   */
  saveDraft() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.data));
    } catch (e) {
      // localStorage not available
    }
  }

  /**
   * Load draft from localStorage
   */
  loadDraft() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        this.data = { ...this.data, ...parsed };
        
        // Restore UI values
        const checkInInput = document.getElementById('checkin-date');
        const checkOutInput = document.getElementById('checkout-date');
        
        if (checkInInput && this.data.checkIn) {
          checkInInput.value = this.data.checkIn;
        }
        
        if (checkOutInput && this.data.checkOut) {
          checkOutInput.value = this.data.checkOut;
        }
      }
    } catch (e) {
      // Invalid data or localStorage not available
    }
  }

  /**
   * Clear draft
   */
  clearDraft() {
    try {
      localStorage.removeItem(this.storageKey);
    } catch (e) {
      // localStorage not available
    }
  }

  /**
   * Submit booking
   */
  async submit() {
    // Validate terms agreement
    const termsCheckbox = document.getElementById('terms-agree');
    if (termsCheckbox && !termsCheckbox.checked) {
      this.showError('Необходимо согласиться с условиями обработки персональных данных');
      return;
    }
    
    // Show loading state
    const submitBtn = this.wizard.querySelector('[data-wizard-submit]');
    const originalText = submitBtn?.textContent;
    
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Отправка...';
    }
    
    try {
      // Simulate API call (replace with actual fetch request)
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success
      this.clearDraft();
      this.showSuccess('Бронирование успешно! Мы свяжемся с вами в ближайшее время.');
      
      // Close modal after delay
      setTimeout(() => {
        const modal = this.wizard.closest('.modal');
        if (modal) {
          modal.querySelector('[data-modal-close]')?.click();
        }
      }, 3000);
      
    } catch (error) {
      this.showError('Произошла ошибка при бронировании. Пожалуйста, попробуйте ещё раз.');
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    }
  }

  /**
   * Show error message
   */
  showError(message) {
    // Simple alert (replace with toast notification)
    alert(message);
  }

  /**
   * Show success message
   */
  showSuccess(message) {
    // Simple alert (replace with toast notification)
    alert(message);
  }

  /**
   * Format date to DD.MM.YYYY
   */
  formatDate(date) {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  }
}
