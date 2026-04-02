/**
 * Form Validator Module
 * Валидация форм с сообщениями об ошибках и поддержкой доступности
 */

export class FormValidator {
  constructor(options = {}) {
    this.options = {
      errorClass: 'form-group--error',
      successClass: 'form-group--success',
      errorAttribute: 'data-error',
      requiredAttribute: 'required',
      patternAttribute: 'pattern',
      minLengthAttribute: 'minlength',
      maxLengthAttribute: 'maxlength',
      ...options,
    };
    
    this.forms = [];
  }

  /**
   * Initialize form validator
   */
  init() {
    this.forms = Array.from(document.querySelectorAll('form[novalidate]'));
    
    this.forms.forEach(form => {
      this.setupForm(form);
    });
  }

  /**
   * Setup form validation
   */
  setupForm(form) {
    // Prevent default submission
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (this.validateForm(form)) {
        form.dispatchEvent(new CustomEvent('form:valid', { bubbles: true }));
      } else {
        form.dispatchEvent(new CustomEvent('form:invalid', { bubbles: true }));
      }
    });
    
    // Real-time validation on input
    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
      // Validate on blur
      input.addEventListener('blur', () => {
        this.validateField(input);
      });
      
      // Clear error on input
      input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) {
          this.clearError(input);
        }
      });
      
      // Phone mask
      if (input.type === 'tel') {
        this.setupPhoneMask(input);
      }
    });
  }

  /**
   * Validate entire form
   */
  validateForm(form) {
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;
    let firstInvalidField = null;
    
    inputs.forEach(input => {
      if (!this.validateField(input)) {
        isValid = false;
        
        if (!firstInvalidField) {
          firstInvalidField = input;
        }
      }
    });
    
    // Focus first invalid field
    if (firstInvalidField) {
      firstInvalidField.focus();
    }
    
    return isValid;
  }

  /**
   * Validate single field
   */
  validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    const tagName = field.tagName.toLowerCase();
    let isValid = true;
    let errorMessage = '';
    
    // Skip disabled fields
    if (field.disabled) {
      return true;
    }
    
    // Required validation
    if (field.hasAttribute(this.options.requiredAttribute)) {
      if (!value) {
        isValid = false;
        errorMessage = this.getRequiredMessage(field);
      }
    }
    
    // Email validation
    if (isValid && type === 'email' && value) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) {
        isValid = false;
        errorMessage = 'Введите корректный email адрес';
      }
    }
    
    // Phone validation
    if (isValid && type === 'tel' && value) {
      const phonePattern = /^[\d\s\+\-\(\)]{10,}$/;
      if (!phonePattern.test(value)) {
        isValid = false;
        errorMessage = 'Введите корректный номер телефона';
      }
    }
    
    // Pattern validation
    if (isValid && field.hasAttribute(this.options.patternAttribute)) {
      const pattern = new RegExp(field.getAttribute(this.options.patternAttribute));
      if (!pattern.test(value)) {
        isValid = false;
        errorMessage = field.dataset.patternMessage || 'Неверный формат поля';
      }
    }
    
    // Min length validation
    if (isValid && field.hasAttribute(this.options.minLengthAttribute)) {
      const minLength = parseInt(field.getAttribute(this.options.minLengthAttribute));
      if (value.length < minLength) {
        isValid = false;
        errorMessage = `Минимальная длина: ${minLength} симв.`;
      }
    }
    
    // Max length validation
    if (isValid && field.hasAttribute(this.options.maxLengthAttribute)) {
      const maxLength = parseInt(field.getAttribute(this.options.maxLengthAttribute));
      if (value.length > maxLength) {
        isValid = false;
        errorMessage = `Максимальная длина: ${maxLength} симв.`;
      }
    }
    
    // Custom validation
    if (isValid && field.dataset.validate) {
      const customValidator = this.customValidators[field.dataset.validate];
      if (customValidator && !customValidator(value, field)) {
        isValid = false;
        errorMessage = field.dataset.errorMessage || 'Ошибка валидации';
      }
    }
    
    // Update UI
    if (isValid) {
      this.clearError(field);
      this.setSuccess(field);
    } else {
      this.setError(field, errorMessage);
    }
    
    return isValid;
  }

  /**
   * Set error state
   */
  setError(field, message) {
    const formGroup = field.closest('.form-group');
    
    if (formGroup) {
      formGroup.classList.add(this.options.errorClass);
      formGroup.classList.remove(this.options.successClass);
    }
    
    field.classList.add('invalid');
    field.setAttribute('aria-invalid', 'true');
    
    // Update error message
    const errorEl = formGroup?.querySelector(`[${this.options.errorAttribute}]`);
    if (errorEl && message) {
      errorEl.textContent = message;
      errorEl.setAttribute('role', 'alert');
    }
  }

  /**
   * Clear error state
   */
  clearError(field) {
    const formGroup = field.closest('.form-group');
    
    if (formGroup) {
      formGroup.classList.remove(this.options.errorClass);
    }
    
    field.classList.remove('invalid');
    field.removeAttribute('aria-invalid');
    
    // Clear error message
    const errorEl = formGroup?.querySelector(`[${this.options.errorAttribute}]`);
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.removeAttribute('role');
    }
  }

  /**
   * Set success state
   */
  setSuccess(field) {
    const formGroup = field.closest('.form-group');
    
    if (formGroup) {
      formGroup.classList.add(this.options.successClass);
    }
    
    field.classList.remove('invalid');
    field.setAttribute('aria-invalid', 'false');
  }

  /**
   * Get required field message
   */
  getRequiredMessage(field) {
    const label = field.closest('.form-group')?.querySelector('.form-label');
    const fieldName = label?.textContent?.toLowerCase() || 'Это поле';
    return `Заполните "${fieldName}"`;
  }

  /**
   * Setup phone mask
   */
  setupPhoneMask(input) {
    const mask = '+7 (___) ___-__-__';
    const placeholder = '+7 (___) ___-__-__';
    
    input.setAttribute('placeholder', placeholder);
    
    const formatPhone = (value) => {
      // Remove all non-digits
      let digits = value.replace(/\D/g, '');
      
      // Limit to 11 digits
      digits = digits.slice(0, 11);
      
      // Add country code if missing
      if (digits.length === 10 && digits[0] !== '7') {
        digits = '7' + digits;
      }
      
      // Format
      let formatted = '+7';
      
      if (digits.length > 1) {
        formatted += ' (' + digits.slice(1, 4);
      }
      
      if (digits.length > 4) {
        formatted += ') ' + digits.slice(4, 7);
      }
      
      if (digits.length > 7) {
        formatted += '-' + digits.slice(7, 9);
      }
      
      if (digits.length > 9) {
        formatted += '-' + digits.slice(9, 11);
      }
      
      return formatted;
    };
    
    input.addEventListener('input', (e) => {
      const formatted = formatPhone(e.target.value);
      input.value = formatted;
    });
    
    input.addEventListener('blur', () => {
      // Remove incomplete mask
      if (input.value === '+7' || input.value === '+7 (') {
        input.value = '';
      }
    });
  }

  /**
   * Custom validators
   */
  customValidators = {
    'checkbox-required': (value, field) => {
      return field.checked;
    },
    'min-value': (value, field) => {
      const min = parseFloat(field.dataset.minValue);
      return parseFloat(value) >= min;
    },
    'max-value': (value, field) => {
      const max = parseFloat(field.dataset.maxValue);
      return parseFloat(value) <= max;
    },
    'match-field': (value, field) => {
      const matchField = document.querySelector(field.dataset.matchField);
      return value === matchField?.value;
    },
  };

  /**
   * Reset form
   */
  resetForm(form) {
    form.reset();
    
    const errorGroups = form.querySelectorAll(`.${this.options.errorClass}`);
    errorGroups.forEach(group => {
      group.classList.remove(this.options.errorClass, this.options.successClass);
    });
    
    const invalidFields = form.querySelectorAll('.invalid');
    invalidFields.forEach(field => {
      field.classList.remove('invalid');
      field.removeAttribute('aria-invalid');
    });
    
    const errorMessages = form.querySelectorAll(`[${this.options.errorAttribute}]`);
    errorMessages.forEach(el => {
      el.textContent = '';
      el.removeAttribute('role');
    });
  }

  /**
   * Validate form programmatically
   */
  validate(formSelector) {
    const form = document.querySelector(formSelector);
    if (!form) return false;
    return this.validateForm(form);
  }

  /**
   * Get form data as object
   */
  getFormData(form) {
    const formData = new FormData(form);
    const data = {};
    
    formData.forEach((value, key) => {
      data[key] = value;
    });
    
    // Handle checkboxes
    const checkboxes = form.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
      data[checkbox.name] = checkbox.checked;
    });
    
    return data;
  }
}
