# Санаторий Щучинск — Официальный сайт

Современный высокопроизводительный сайт санатория «Щучинск» на стеке HTML5, CSS3 и Vanilla JavaScript.

## 📋 О проекте

**Концепция:** «Цифровая природа» — минимализм, органические формы, тактильность без визуального шума.

**Целевая аудитория:** Пользователи 25-65 лет, включая семьи, пары и корпоративных клиентов из Казахстана и стран СНГ.

**Основные цели:**
- Презентация услуг санатория
- Повышение доверия аудитории
- Увеличение прямых бронирований
- Снижение нагрузки на кол-центр

## 🚀 Быстрый старт

### Локальный запуск

1. Откройте `index.html` в современном браузере
2. Для корректной работы ES-модулей используйте локальный сервер:

```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve

# PHP
php -S localhost:8000
```

3. Откройте `http://localhost:8000` в браузере

## 📁 Структура проекта

```
ТЕКСТ/
├── index.html              # Главная страница
├── html/                   # Дополнительные HTML-страницы
├── css/
│   ├── variables.css       # CSS переменные и дизайн-токены
│   ├── base.css            # Базовые стили и reset
│   ├── components.css      # UI компоненты
│   ├── layout.css          # Сеточные макеты и утилиты
│   ├── themes.css          # Светлая/тёмная темы
│   └── utilities.css       # Утилитарные классы
├── js/
│   ├── main.js             # Точка входа приложения
│   └── modules/
│       ├── theme.js        # Управление темами
│       ├── mobileMenu.js   # Мобильное меню
│       ├── smoothScroll.js # Плавная прокрутка
│       ├── headerScroll.js # Поведение хедера
│       ├── filterSystem.js # Фильтрация контента
│       ├── modalManager.js # Модальные окна
│       ├── bookingWizard.js# Визард бронирования
│       ├── formValidator.js# Валидация форм
│       ├── languageSwitcher.js # Переключение языков
│       ├── intersectionAnimations.js # Scroll-анимации
│       ├── counterAnimation.js # Анимация счётчиков
│       └── parallax.js     # Параллакс-эффекты
└── assets/
    ├── images/             # Изображения
    ├── fonts/              # Шрифты
    └── icons/              # Иконки (SVG)
```

## 🎨 Дизайн-система

### Цветовая палитра

| Название | Переменная | Значение |
|----------|------------|----------|
| Primary 900 | `--color-primary-900` | #0d2820 |
| Primary 800 | `--color-primary-800` | #1a4d3e |
| Primary 700 | `--color-primary-700` | #236352 |
| Accent 700 | `--color-accent-700` | #2d9d78 |
| Warm 500 | `--color-warm-500` | #c9a96a |

### Типографика

Шрифт: **Manrope** (переменный, с поддержкой кириллицы)

```css
/* Fluid typography через clamp() */
--font-size-xs: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
--font-size-base: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
--font-size-4xl: clamp(2rem, 1.5rem + 2.5vw, 3rem);
```

### Тёмная тема

Переключение тем реализовано через атрибут `data-theme`:

```html
<html data-theme="light">  <!-- или "dark" -->
```

Выбор темы сохраняется в `localStorage`.

## 🔧 Модули JavaScript

### ThemeManager

Управление светлой/тёмной темой:

```javascript
import { ThemeManager } from './modules/theme.js';

const theme = new ThemeManager('my-theme-key');
await theme.init();
theme.toggle();  // Переключить тему
theme.setTheme('dark');  // Установить тему
```

### MobileMenu

Мобильное меню с анимациями:

```javascript
import { MobileMenu } from './modules/mobileMenu.js';

const menu = new MobileMenu();
menu.init();
menu.open();
menu.close();
```

### BookingWizard

Многошаговая форма бронирования:

```javascript
import { BookingWizard } from './modules/bookingWizard.js';

const wizard = new BookingWizard('booking-draft-key');
wizard.init();
// Автоматическое сохранение черновика в localStorage
```

### LanguageSwitcher

Переключение языков (RU, KZ, EN):

```javascript
import { LanguageSwitcher } from './modules/languageSwitcher.js';

const lang = new LanguageSwitcher('site-lang');
await lang.init();
lang.setLanguage('en');
lang.t('hero.title');  // Получить перевод
```

## 📝 Использование i18n

Для перевода контента используйте атрибут `data-i18n`:

```html
<h1 data-i18n="hero.title">Санаторий Щучинск</h1>
<p data-i18n="hero.description">Описание...</p>
<button data-i18n="btn.book">Забронировать</button>
```

## ♿ Доступность (WCAG 2.2 AA)

- Контрастность не менее 4.5:1
- Видимый фокус для клавиатурной навигации
- ARIA-атрибуты для скринридеров
- Поддержка `prefers-reduced-motion`
- Skip-link для пропуска навигации

## 🎯 Производительность

### Целевые метрики Lighthouse

| Метрика | Цель | Фактически |
|---------|------|------------|
| Performance | ≥90 | — |
| Accessibility | ≥90 | — |
| Best Practices | ≥90 | — |
| SEO | ≥90 | — |

### Оптимизации

- Критический CSS инлайн
- Скрипты с `defer`/`async`
- Изображения в WebP/AVIF
- Шрифты с `font-display: swap`
- GPU-ускоренные анимации (`transform`, `opacity`)

## 🌐 Кроссбраузерность

| Браузер | Версия |
|---------|--------|
| Chrome | 100+ |
| Safari | 15.4+ |
| Firefox | 115+ |
| Edge | 100+ |

## 📱 Адаптивность

Mobile-first подход с использованием:
- Container Queries
- CSS Grid и Flexbox
- `clamp()` для fluid-размеров
- Safe area insets для мобильных устройств

Тестирование: 320px — 2560px

## 🔒 Безопасность

- CSP-заголовки (настраиваются на сервере)
- Защита форм от XSS и CSRF
- Honeypot-поля для защиты от спама
- Санитайзинг ввода
- `rel="noopener noreferrer"` для внешних ссылок

## 🚀 Развёртывание

### Требования к серверу

- Поддержка HTTPS
- Заголовки безопасности (CSP, HSTS, etc.)
- Gzip/Brotli сжатие
- Кэширование статических ресурсов

### Пример nginx конфигурации

```nginx
server {
    listen 443 ssl http2;
    server_name shchuchinsk-sanatorium.kz;
    
    root /var/www/shchuchinsk;
    index index.html;
    
    # SSL
    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;
    
    # Security headers
    add_header Content-Security-Policy "default-src 'self'; ...";
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    
    # Gzip
    gzip on;
    gzip_types text/plain text/css application/json application/javascript;
    
    # Cache static assets
    location ~* \.(css|js|jpg|jpeg|png|gif|ico|svg|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

## 📖 Редактирование контента

### Изменение текстов

1. Откройте `index.html`
2. Найдите нужный элемент
3. Измените текст содержимого
4. Для многоязычных текстов обновите `js/modules/languageSwitcher.js`

### Добавление программы лечения

```html
<article class="programs-grid__item program-card" data-category="cardio">
  <div class="program-card__image">
    <img src="path/to/image.jpg" alt="Название программы" loading="lazy">
  </div>
  <div class="program-card__content">
    <h3 class="program-card__title">Название</h3>
    <p class="program-card__description">Описание...</p>
    <ul class="program-card__features">
      <li>Услуга 1</li>
      <li>Услуга 2</li>
    </ul>
    <div class="program-card__footer">
      <span class="program-card__price">от 100 000 ₸</span>
      <a href="#booking" class="btn btn--primary">Забронировать</a>
    </div>
  </div>
</article>
```

### Изменение контактной информации

Найдите секцию `#contacts` и обновите:

```html
<div class="contact-item">
  <div class="contact-item__icon">...</div>
  <div class="contact-item__content">
    <h4 class="contact-item__title">Телефон</h4>
    <a href="tel:+77163612345" class="contact-item__link">+7 (71636) 1-23-45</a>
  </div>
</div>
```

## 🧪 Тестирование

### Проверка валидности HTML

```bash
# Используем валидатор W3C
https://validator.w3.org/
```

### Проверка производительности

```bash
# Lighthouse CLI
npm install -g lighthouse
lighthouse http://localhost:8000 --view

# Или через Chrome DevTools
```

### Проверка доступности

- [WAVE](https://wave.webaim.org/)
- [axe DevTools](https://www.deque.com/axe/devtools/)
- Lighthouse Accessibility Audit

## 📦 Зависимости

Проект использует только Vanilla JavaScript без обязательных внешних зависимостей.

**Опционально допускаются:**
- GSAP — для сложных анимаций
- Swiper — для слайдеров
- Lucide Icons — для иконок

## 📄 Лицензия

© 2025 Санаторий Щучинск. Все права защищены.

## 📞 Контакты разработчика

По вопросам технической поддержки обращайтесь:
- Email: support@shchuchinsk-sanatorium.kz
- Телефон: +7 (71636) 1-23-45

---

**Версия:** 1.0.0  
**Дата обновления:** Апрель 2025
