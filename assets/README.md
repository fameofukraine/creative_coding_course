# Папка ресурсів (assets)

Тут зберігаються локальні ресурси проєкту: зображення, іконки, шрифти,
демонстраційні файли тощо.

Зараз усі бібліотеки та шрифти підключаються з CDN:

- Tailwind CSS — https://cdn.tailwindcss.com
- Lucide Icons — https://unpkg.com/lucide@latest
- Google Fonts (Inter, Fira Code) — https://fonts.googleapis.com
- p5.js (у пісочниці) — https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.0/p5.min.js
- Firebase — https://www.gstatic.com/firebasejs/11.6.1/

Якщо потрібна робота повністю офлайн, скопіюйте ці файли сюди
(наприклад, `assets/vendor/p5.min.js`) і замініть посилання в `index.html`
та `js/app.js`.
