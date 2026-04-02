/**
 * Language Switcher Module
 * Переключение языков с сохранением выбора и hreflang-разметкой
 */

export class LanguageSwitcher {
  constructor(storageKey = 'shchuchinsk-lang') {
    this.storageKey = storageKey;
    this.currentLang = this.getSavedLanguage() || 'ru';
    this.supportedLanguages = ['ru', 'kk', 'en'];
    
    this.translations = {
      ru: {
        // Header
        'nav.about': 'О санатории',
        'nav.treatment': 'Лечение',
        'nav.rooms': 'Проживание',
        'nav.nutrition': 'Питание',
        'nav.gallery': 'Галерея',
        'nav.contacts': 'Контакты',
        'btn.book': 'Забронировать',
        
        // Hero
        'hero.title': 'Санаторий Щучинск',
        'hero.subtitle': 'Гармония природы и здоровья',
        'hero.description': 'Современные медицинские программы в окружении озера Щучье и вековых сосновых боров. Премиальный сервис для вашего восстановления.',
        'hero.pickProgram': 'Подобрать программу',
        'hero.virtualTour': 'Виртуальный тур',
        'hero.experience': 'лет опыта',
        'hero.programs': 'программ лечения',
        'hero.satisfaction': '% довольных гостей',
        
        // Quick Booking
        'quickBooking.title': 'Быстрый подбор программы',
        'quickBooking.purpose': 'Цель визита',
        'quickBooking.duration': 'Длительность',
        'quickBooking.selectPurpose': 'Выберите цель',
        'quickBooking.selectDuration': 'Выберите срок',
        'quickBooking.submit': 'Показать программы',
        
        // Advantages
        'advantages.title': 'Почему выбирают нас',
        'advantages.subtitle': 'Уникальное сочетание природных факторов и современных медицинских технологий',
        'advantages.equipment.title': 'Современное оборудование',
        'advantages.equipment.desc': 'Диагностические и лечебные аппараты экспертного класса',
        'advantages.doctors.title': 'Квалифицированные врачи',
        'advantages.doctors.desc': 'Специалисты высшей категории с опытом от 10 лет',
        'advantages.nature.title': 'Природные факторы',
        'advantages.nature.desc': 'Уникальный микроклимат и целебные воды озера Щучье',
        'advantages.service.title': 'Премиальный сервис',
        'advantages.service.desc': 'Индивидуальный подход и комфортабельные номера',
        
        // Treatment
        'treatment.title': 'Программы лечения',
        'treatment.subtitle': 'Индивидуальные программы для достижения ваших целей здоровья',
        'treatment.filter.all': 'Все программы',
        'treatment.filter.cardio': 'Кардиология',
        'treatment.filter.neuro': 'Неврология',
        'treatment.filter.ortho': 'Ортопедия',
        'treatment.filter.relax': 'Релакс',
        'treatment.filter.detox': 'Детокс',
        'treatment.viewAll': 'Все программы',
        
        // Rooms
        'rooms.title': 'Проживание',
        'rooms.subtitle': 'Комфортабельные номера различных категорий',
        'rooms.night': '/ ночь',
        'rooms.select': 'Выбрать',
        
        // Reviews
        'reviews.title': 'Отзывы гостей',
        'reviews.subtitle': 'Реальные истории людей, которые уже посетили наш санаторий',
        'reviews.viewAll': 'Все отзывы',
        'reviews.leaveReview': 'Оставить отзыв',
        'reviews.videoReview': 'Видеоотзыв',
        
        // Contacts
        'contacts.title': 'Контакты',
        'contacts.subtitle': 'Свяжитесь с нами любым удобным способом',
        'contacts.address': 'Адрес',
        'contacts.phone': 'Телефон',
        'contacts.email': 'Email',
        'contacts.hours': 'Режим работы',
        'contacts.hoursValue': 'Круглосуточно',
        'contacts.bookingHours': 'Отдел бронирования: 08:00 — 20:00',
        'contacts.sendMessage': 'Отправить сообщение',
        'contacts.privacy': 'Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности',
        
        // Footer
        'footer.tagline': 'Гармония природы и здоровья',
        'footer.navigation': 'Навигация',
        'footer.contacts': 'Контакты',
        'footer.documents': 'Документы',
        'footer.license': 'Лицензия',
        'footer.terms': 'Условия использования',
        'footer.privacy': 'Политика конфиденциальности',
        'footer.cookies': 'Политика cookies',
        'footer.copyright': '© {year} Санаторий Щучинск. Все права защищены.',
        'footer.disclaimer': 'Информация на сайте не является публичной офертой. Имеются противопоказания, необходима консультация специалиста.',
        
        // Forms
        'form.name': 'Ваше имя',
        'form.phone': 'Телефон',
        'form.email': 'Email',
        'form.message': 'Сообщение',
        'form.comment': 'Комментарий',
        'form.submit': 'Отправить',
        'form.required': '* Обязательные поля',
        
        // Booking
        'booking.title': 'Бронирование',
        'booking.step1': 'Даты',
        'booking.step2': 'Программа',
        'booking.step3': 'Номер',
        'booking.step4': 'Данные',
        'booking.step5': 'Подтверждение',
        'booking.checkIn': 'Дата заезда',
        'booking.checkOut': 'Дата выезда',
        'booking.adults': 'Взрослые',
        'booking.children': 'Дети',
        'booking.guestData': 'Данные гостей',
        'booking.confirmation': 'Подтверждение бронирования',
        'booking.total': 'Итого:',
        'booking.terms': 'Я согласен с условиями обработки персональных данных',
        'booking.submit': 'Забронировать',
        'booking.back': 'Назад',
        'booking.next': 'Далее',
      },
      kk: {
        // Header
        'nav.about': 'Санаторий туралы',
        'nav.treatment': 'Емдеу',
        'nav.rooms': 'Тұру',
        'nav.nutrition': 'Тамақтану',
        'nav.gallery': 'Галерея',
        'nav.contacts': 'Байланыс',
        'btn.book': 'Брондау',
        
        // Hero
        'hero.title': 'Щучинск санаторийі',
        'hero.subtitle': 'Табиғат пен денсаулық үйлесімі',
        'hero.description': 'Щучье көлі мен қарағайлы орманның қоршауында заманауи медициналық бағдарламалар. Қалпына келтіру үшін премиум қызмет.',
        'hero.pickProgram': 'Бағдарламаны таңдау',
        'hero.virtualTour': 'Виртуалды тур',
        'hero.experience': 'жыл тәжірибе',
        'hero.programs': 'емдеу бағдарламалары',
        'hero.satisfaction': '% қанағаттанған қонақтар',
        
        // Quick Booking
        'quickBooking.title': 'Бағдарламаны жылдам таңдау',
        'quickBooking.purpose': 'Келу мақсаты',
        'quickBooking.duration': 'Ұзақтығы',
        'quickBooking.selectPurpose': 'Мақсатты таңдаңыз',
        'quickBooking.selectDuration': 'Мерзімді таңдаңыз',
        'quickBooking.submit': 'Бағдарламаларды көрсету',
        
        // Advantages
        'advantages.title': 'Бізді неге таңдайды',
        'advantages.subtitle': 'Табиғи факторлар мен заманауи медициналық технологиялардың бірегей үйлесімі',
        'advantages.equipment.title': 'Заманауи жабдықтар',
        'advantages.equipment.desc': 'Сараптамалық класстық диагностикалық және емдеу аппараттары',
        'advantages.doctors.title': 'Білікті дәрігерлер',
        'advantages.doctors.desc': '10 жылдан астам тәжірибесі бар жоғары санатты мамандар',
        'advantages.nature.title': 'Табиғи факторлар',
        'advantages.nature.desc': 'Бірегей микроклимат және Щучье көлінің емдік сулары',
        'advantages.service.title': 'Премиум қызмет',
        'advantages.service.desc': 'Жеке көзқарас және жайлы нөмірлер',
        
        // Treatment
        'treatment.title': 'Емдеу бағдарламалары',
        'treatment.subtitle': 'Денсаулық мақсаттарына жету үшін жеке бағдарламалар',
        'treatment.filter.all': 'Барлық бағдарламалар',
        'treatment.filter.cardio': 'Кардиология',
        'treatment.filter.neuro': 'Неврология',
        'treatment.filter.ortho': 'Ортопедия',
        'treatment.filter.relax': 'Релакс',
        'treatment.filter.detox': 'Детокс',
        'treatment.viewAll': 'Барлық бағдарламалар',
        
        // Rooms
        'rooms.title': 'Тұру',
        'rooms.subtitle': 'Әртүрлі санаттағы жайлы нөмірлер',
        'rooms.night': '/ түн',
        'rooms.select': 'Таңдау',
        
        // Reviews
        'reviews.title': 'Қонақтардың пікірлері',
        'reviews.subtitle': 'Біздің санаторийге келген адамдардың шынайы әңгімелері',
        'reviews.viewAll': 'Барлық пікірлер',
        'reviews.leaveReview': 'Пікір қалдыру',
        'reviews.videoReview': 'Бейне пікір',
        
        // Contacts
        'contacts.title': 'Байланыс',
        'contacts.subtitle': 'Бізбен кез келген ыңғайлы тәсілмен байланысыңыз',
        'contacts.address': 'Мекенжай',
        'contacts.phone': 'Телефон',
        'contacts.email': 'Email',
        'contacts.hours': 'Жұмыс уақыты',
        'contacts.hoursValue': 'Тәулік бойы',
        'contacts.bookingHours': 'Брондау бөлімі: 08:00 — 20:00',
        'contacts.sendMessage': 'Хабарлама жіберу',
        'contacts.privacy': 'Түймені басу арқылы сіз құпиялылық саясатымен келісесіз',
        
        // Footer
        'footer.tagline': 'Табиғат пен денсаулық үйлесімі',
        'footer.navigation': 'Навигация',
        'footer.contacts': 'Байланыс',
        'footer.documents': 'Құжаттар',
        'footer.license': 'Лицензия',
        'footer.terms': 'Пайдалану шарттары',
        'footer.privacy': 'Құпиялылық саясаты',
        'footer.cookies': 'Cookies саясаты',
        'footer.copyright': '© {year} Щучинск санаторийі. Барлық құқықтар қорғалған.',
        'footer.disclaimer': 'Сайттағы ақпарат жария оферта болып табылмайды. Қарсы көрсетілімдер бар, маманмен кеңесу қажет.',
        
        // Forms
        'form.name': 'Сіздің атыңыз',
        'form.phone': 'Телефон',
        'form.email': 'Email',
        'form.message': 'Хабарлама',
        'form.comment': 'Комментарий',
        'form.submit': 'Жіберу',
        'form.required': '* Міндетті өрістер',
        
        // Booking
        'booking.title': 'Брондау',
        'booking.step1': 'Күндер',
        'booking.step2': 'Бағдарлама',
        'booking.step3': 'Нөмір',
        'booking.step4': 'Деректер',
        'booking.step5': 'Растау',
        'booking.checkIn': 'Кіру күні',
        'booking.checkOut': 'Шығу күні',
        'booking.adults': 'Ересектер',
        'booking.children': 'Балалар',
        'booking.guestData': 'Қонақ деректері',
        'booking.confirmation': 'Брондауды растау',
        'booking.total': 'Барлығы:',
        'booking.terms': 'Мен жеке деректерді өңдеу шарттарымен келісемін',
        'booking.submit': 'Брондау',
        'booking.back': 'Артқа',
        'booking.next': 'Әрі қарай',
      },
      en: {
        // Header
        'nav.about': 'About',
        'nav.treatment': 'Treatment',
        'nav.rooms': 'Rooms',
        'nav.nutrition': 'Nutrition',
        'nav.gallery': 'Gallery',
        'nav.contacts': 'Contacts',
        'btn.book': 'Book Now',
        
        // Hero
        'hero.title': 'Shchuchinsk Sanatorium',
        'hero.subtitle': 'Harmony of Nature and Health',
        'hero.description': 'Modern medical programs surrounded by Lake Shchuchye and ancient pine forests. Premium service for your recovery.',
        'hero.pickProgram': 'Pick a Program',
        'hero.virtualTour': 'Virtual Tour',
        'hero.experience': 'years experience',
        'hero.programs': 'treatment programs',
        'hero.satisfaction': '% satisfied guests',
        
        // Quick Booking
        'quickBooking.title': 'Quick Program Selection',
        'quickBooking.purpose': 'Purpose of Visit',
        'quickBooking.duration': 'Duration',
        'quickBooking.selectPurpose': 'Select purpose',
        'quickBooking.selectDuration': 'Select duration',
        'quickBooking.submit': 'Show Programs',
        
        // Advantages
        'advantages.title': 'Why Choose Us',
        'advantages.subtitle': 'Unique combination of natural factors and modern medical technologies',
        'advantages.equipment.title': 'Modern Equipment',
        'advantages.equipment.desc': 'Expert-class diagnostic and treatment equipment',
        'advantages.doctors.title': 'Qualified Doctors',
        'advantages.doctors.desc': 'Top-category specialists with 10+ years experience',
        'advantages.nature.title': 'Natural Factors',
        'advantages.nature.desc': 'Unique microclimate and healing waters of Lake Shchuchye',
        'advantages.service.title': 'Premium Service',
        'advantages.service.desc': 'Individual approach and comfortable rooms',
        
        // Treatment
        'treatment.title': 'Treatment Programs',
        'treatment.subtitle': 'Individual programs to achieve your health goals',
        'treatment.filter.all': 'All Programs',
        'treatment.filter.cardio': 'Cardiology',
        'treatment.filter.neuro': 'Neurology',
        'treatment.filter.ortho': 'Orthopedics',
        'treatment.filter.relax': 'Relax',
        'treatment.filter.detox': 'Detox',
        'treatment.viewAll': 'All Programs',
        
        // Rooms
        'rooms.title': 'Accommodation',
        'rooms.subtitle': 'Comfortable rooms of various categories',
        'rooms.night': '/ night',
        'rooms.select': 'Select',
        
        // Reviews
        'reviews.title': 'Guest Reviews',
        'reviews.subtitle': 'Real stories from people who have visited our sanatorium',
        'reviews.viewAll': 'All Reviews',
        'reviews.leaveReview': 'Leave a Review',
        'reviews.videoReview': 'Video Review',
        
        // Contacts
        'contacts.title': 'Contacts',
        'contacts.subtitle': 'Contact us in any convenient way',
        'contacts.address': 'Address',
        'contacts.phone': 'Phone',
        'contacts.email': 'Email',
        'contacts.hours': 'Working Hours',
        'contacts.hoursValue': '24/7',
        'contacts.bookingHours': 'Booking Department: 08:00 — 20:00',
        'contacts.sendMessage': 'Send Message',
        'contacts.privacy': 'By clicking the button, you agree to the privacy policy',
        
        // Footer
        'footer.tagline': 'Harmony of Nature and Health',
        'footer.navigation': 'Navigation',
        'footer.contacts': 'Contacts',
        'footer.documents': 'Documents',
        'footer.license': 'License',
        'footer.terms': 'Terms of Use',
        'footer.privacy': 'Privacy Policy',
        'footer.cookies': 'Cookies Policy',
        'footer.copyright': '© {year} Shchuchinsk Sanatorium. All rights reserved.',
        'footer.disclaimer': 'Information on the website is not a public offer. Contraindications exist, specialist consultation required.',
        
        // Forms
        'form.name': 'Your Name',
        'form.phone': 'Phone',
        'form.email': 'Email',
        'form.message': 'Message',
        'form.comment': 'Comment',
        'form.submit': 'Submit',
        'form.required': '* Required fields',
        
        // Booking
        'booking.title': 'Booking',
        'booking.step1': 'Dates',
        'booking.step2': 'Program',
        'booking.step3': 'Room',
        'booking.step4': 'Details',
        'booking.step5': 'Confirmation',
        'booking.checkIn': 'Check-in Date',
        'booking.checkOut': 'Check-out Date',
        'booking.adults': 'Adults',
        'booking.children': 'Children',
        'booking.guestData': 'Guest Details',
        'booking.confirmation': 'Booking Confirmation',
        'booking.total': 'Total:',
        'booking.terms': 'I agree to the personal data processing terms',
        'booking.submit': 'Book Now',
        'booking.back': 'Back',
        'booking.next': 'Next',
      },
    };
  }

  /**
   * Initialize language switcher
   */
  async init() {
    this.applyLanguage(this.currentLang);
    this.setupEventListeners();
    this.updateHreflang();
  }

  /**
   * Get saved language from localStorage
   */
  getSavedLanguage() {
    try {
      return localStorage.getItem(this.storageKey);
    } catch (e) {
      return null;
    }
  }

  /**
   * Save language to localStorage
   */
  saveLanguage(lang) {
    try {
      localStorage.setItem(this.storageKey, lang);
    } catch (e) {
      // localStorage not available
    }
  }

  /**
   * Apply language to document
   */
  applyLanguage(lang) {
    if (!this.supportedLanguages.includes(lang)) {
      lang = 'ru';
    }
    
    this.currentLang = lang;
    
    // Update html lang attribute
    document.documentElement.setAttribute('lang', lang);
    
    // Update all translatable elements
    this.translatePage(lang);
    
    // Update hreflang links
    this.updateHreflang();
    
    // Dispatch custom event
    window.dispatchEvent(new CustomEvent('language:changed', { detail: { lang } }));
  }

  /**
   * Translate page content
   */
  translatePage(lang) {
    const translations = this.translations[lang] || this.translations.ru;
    
    // Translate elements with data-i18n attribute
    const elements = document.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
      const key = element.getAttribute('data-i18n');
      const translation = translations[key];
      
      if (translation) {
        // Check if element has child nodes that should not be translated
        const childNodes = element.childNodes;
        let hasOnlyText = true;
        
        childNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            hasOnlyText = false;
          }
        });
        
        if (hasOnlyText) {
          element.textContent = translation;
        } else {
          // Replace only text nodes
          childNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE) {
              node.textContent = translation;
            }
          });
        }
      }
    });
    
    // Translate placeholders
    const inputs = document.querySelectorAll('[data-i18n-placeholder]');
    inputs.forEach(input => {
      const key = input.getAttribute('data-i18n-placeholder');
      const translation = translations[key];
      
      if (translation) {
        input.setAttribute('placeholder', translation);
      }
    });
    
    // Translate titles
    const titles = document.querySelectorAll('[data-i18n-title]');
    titles.forEach(element => {
      const key = element.getAttribute('data-i18n-title');
      const translation = translations[key];
      
      if (translation) {
        element.setAttribute('title', translation);
      }
    });
    
    // Update copyright year
    const copyrightElements = document.querySelectorAll('[data-i18n-html]');
    copyrightElements.forEach(element => {
      const key = element.getAttribute('data-i18n-html');
      let translation = translations[key];
      
      if (translation) {
        translation = translation.replace('{year}', new Date().getFullYear());
        element.innerHTML = translation;
      }
    });
  }

  /**
   * Update hreflang links
   */
  updateHreflang() {
    const currentUrl = window.location.href;
    const baseUrl = currentUrl.split('?')[0].split('#')[0];
    
    // Update or create hreflang links
    this.supportedLanguages.forEach(lang => {
      let hreflangLink = document.querySelector(`link[hreflang="${lang}"]`);
      
      const url = lang === 'ru' ? baseUrl : `${baseUrl}?lang=${lang}`;
      
      if (!hreflangLink) {
        hreflangLink = document.createElement('link');
        hreflangLink.rel = 'alternate';
        hreflangLink.hreflang = lang;
        document.head.appendChild(hreflangLink);
      }
      
      hreflangLink.href = url;
    });
    
    // Update x-default
    let defaultLink = document.querySelector('link[hreflang="x-default"]');
    
    if (!defaultLink) {
      defaultLink = document.createElement('link');
      defaultLink.rel = 'alternate';
      defaultLink.hreflang = 'x-default';
      document.head.appendChild(defaultLink);
    }
    
    defaultLink.href = baseUrl;
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    const languageButtons = document.querySelectorAll('[data-lang]');
    
    languageButtons.forEach(button => {
      button.addEventListener('click', () => {
        const lang = button.getAttribute('data-lang');
        this.setLanguage(lang);
      });
    });
  }

  /**
   * Set language
   */
  setLanguage(lang) {
    if (this.supportedLanguages.includes(lang)) {
      this.applyLanguage(lang);
      this.saveLanguage(lang);
      this.updateActiveButton(lang);
    }
  }

  /**
   * Update active button state
   */
  updateActiveButton(activeLang) {
    const buttons = document.querySelectorAll('[data-lang]');
    
    buttons.forEach(button => {
      const lang = button.getAttribute('data-lang');
      
      if (lang === activeLang) {
        button.classList.add('lang-switcher__btn--active');
        button.setAttribute('aria-current', 'true');
      } else {
        button.classList.remove('lang-switcher__btn--active');
        button.removeAttribute('aria-current');
      }
    });
  }

  /**
   * Get current language
   */
  getLanguage() {
    return this.currentLang;
  }

  /**
   * Get translation by key
   */
  t(key, lang = null) {
    const language = lang || this.currentLang;
    const translations = this.translations[language] || this.translations.ru;
    return translations[key] || key;
  }
}
