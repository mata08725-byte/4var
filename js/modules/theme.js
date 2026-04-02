/**
 * Theme Manager Module
 * Управление светлой/тёмной темой с сохранением предпочтений
 */

export class ThemeManager {
  constructor(storageKey = 'shchuchinsk-theme') {
    this.storageKey = storageKey;
    this.currentTheme = this.getSavedTheme() || this.getSystemPreference();
    this.htmlElement = document.documentElement;
  }

  /**
   * Initialize theme manager
   */
  async init() {
    this.applyTheme(this.currentTheme);
    this.setupEventListeners();
    this.setupThemeToggle();
  }

  /**
   * Get saved theme from localStorage
   */
  getSavedTheme() {
    try {
      return localStorage.getItem(this.storageKey);
    } catch (e) {
      return null;
    }
  }

  /**
   * Save theme to localStorage
   */
  saveTheme(theme) {
    try {
      localStorage.setItem(this.storageKey, theme);
    } catch (e) {
      // localStorage not available
    }
  }

  /**
   * Get system preference
   */
  getSystemPreference() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  /**
   * Apply theme to document
   */
  applyTheme(theme) {
    this.htmlElement.setAttribute('data-theme', theme);
    this.currentTheme = theme;
    
    // Update meta theme-color
    this.updateMetaThemeColor(theme);
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('theme:changed', { detail: { theme } }));
  }

  /**
   * Update meta theme-color tag
   */
  updateMetaThemeColor(theme) {
    const lightColor = '#1a4d3e';
    const darkColor = '#0d2820';
    
    let metaTag = document.querySelector('meta[name="theme-color"]');
    
    if (!metaTag) {
      metaTag = document.createElement('meta');
      metaTag.name = 'theme-color';
      document.head.appendChild(metaTag);
    }
    
    metaTag.content = theme === 'dark' ? darkColor : lightColor;
  }

  /**
   * Toggle between light and dark themes
   */
  toggle() {
    const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(newTheme);
    this.saveTheme(newTheme);
  }

  /**
   * Set specific theme
   */
  setTheme(theme) {
    if (['light', 'dark'].includes(theme)) {
      this.applyTheme(theme);
      this.saveTheme(theme);
    }
  }

  /**
   * Get current theme
   */
  getTheme() {
    return this.currentTheme;
  }

  /**
   * Setup theme toggle button
   */
  setupThemeToggle() {
    const toggleButtons = document.querySelectorAll('[data-theme-toggle]');
    
    toggleButtons.forEach(button => {
      button.addEventListener('click', () => this.toggle());
      
      // Add keyboard support
      button.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.toggle();
        }
      });
    });
  }

  /**
   * Setup event listeners for system preference changes
   */
  setupEventListeners() {
    // Listen for system theme changes
    if (window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      // Use modern addEventListener if available
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', (e) => {
          // Only apply system theme if user hasn't set a preference
          if (!this.getSavedTheme()) {
            this.applyTheme(e.matches ? 'dark' : 'light');
          }
        });
      } else if (mediaQuery.addListener) {
        // Fallback for older browsers
        mediaQuery.addListener((e) => {
          if (!this.getSavedTheme()) {
            this.applyTheme(e.matches ? 'dark' : 'light');
          }
        });
      }
    }
  }
}
