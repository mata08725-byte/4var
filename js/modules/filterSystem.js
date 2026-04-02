/**
 * Filter System Module
 * Фильтрация контента без перезагрузки страницы
 */

export class FilterSystem {
  constructor(options = {}) {
    this.options = {
      filterAttribute: 'data-filter',
      targetAttribute: 'data-category',
      activeClass: 'filter-btn--active',
      hiddenClass: 'program-card--hidden',
      animationClass: 'program-card--animating',
      ...options,
    };
    
    this.activeFilter = 'all';
  }

  /**
   * Initialize filter system
   */
  init() {
    this.filterButtons = document.querySelectorAll(`[${this.options.filterAttribute}]`);
    
    if (this.filterButtons.length === 0) {
      return;
    }
    
    this.setupEventListeners();
    this.updateActiveButton();
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    this.filterButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        e.preventDefault();
        const filterValue = button.getAttribute(this.options.filterAttribute);
        this.filter(filterValue);
      });
      
      // Keyboard support
      button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const filterValue = button.getAttribute(this.options.filterAttribute);
          this.filter(filterValue);
        }
      });
    });
  }

  /**
   * Filter items by category
   */
  filter(filterValue) {
    if (filterValue === this.activeFilter) {
      return;
    }
    
    this.activeFilter = filterValue;
    this.updateActiveButton();
    
    // Get all filterable items
    const items = document.querySelectorAll(`[${this.options.targetAttribute}]`);
    
    items.forEach((item, index) => {
      const category = item.getAttribute(this.options.targetAttribute);
      const shouldShow = filterValue === 'all' || category === filterValue;
      
      // Stagger animation
      setTimeout(() => {
        if (shouldShow) {
          this.showItem(item);
        } else {
          this.hideItem(item);
        }
      }, index * 30);
    });
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('filter:changed', { 
      detail: { filter: filterValue } 
    }));
  }

  /**
   * Show item with animation
   */
  showItem(item) {
    item.classList.remove(this.options.hiddenClass);
    item.classList.add(this.options.animationClass);
    item.style.display = '';
    item.setAttribute('aria-hidden', 'false');
    
    // Remove animation class after animation completes
    setTimeout(() => {
      item.classList.remove(this.options.animationClass);
    }, 300);
  }

  /**
   * Hide item with animation
   */
  hideItem(item) {
    item.classList.add(this.options.animationClass);
    item.setAttribute('aria-hidden', 'true');
    
    setTimeout(() => {
      item.classList.add(this.options.hiddenClass);
      item.style.display = 'none';
      item.classList.remove(this.options.animationClass);
    }, 300);
  }

  /**
   * Update active button state
   */
  updateActiveButton() {
    this.filterButtons.forEach(button => {
      const filterValue = button.getAttribute(this.options.filterAttribute);
      
      if (filterValue === this.activeFilter) {
        button.classList.add(this.options.activeClass);
        button.setAttribute('aria-pressed', 'true');
      } else {
        button.classList.remove(this.options.activeClass);
        button.setAttribute('aria-pressed', 'false');
      }
    });
  }

  /**
   * Get current filter value
   */
  getActiveFilter() {
    return this.activeFilter;
  }

  /**
   * Reset filter to show all items
   */
  reset() {
    this.filter('all');
  }

  /**
   * Get visible items count
   */
  getVisibleCount() {
    const items = document.querySelectorAll(`[${this.options.targetAttribute}]`);
    return Array.from(items).filter(item => {
      return !item.classList.contains(this.options.hiddenClass);
    }).length;
  }
}
