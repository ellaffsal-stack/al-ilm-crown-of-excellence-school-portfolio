const langToggle = document.getElementById('lang-toggle');
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;
const bodyElement = document.body;

let currentLang = 'ar';
let isDark = false;

function updateTexts() {
    const elements = document.querySelectorAll('[data-ar][data-en]');
    elements.forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });

    if (currentLang === 'ar') {
        htmlElement.setAttribute('lang', 'ar');
        htmlElement.setAttribute('dir', 'rtl');
        langToggle.textContent = 'English';
        document.title = 'مدرسة العلم تاج التميز | بوابة القبول والتسجيل';
    } else {
        htmlElement.setAttribute('lang', 'en');
        htmlElement.setAttribute('dir', 'ltr');
        langToggle.textContent = 'العربية';
        document.title = 'Al-Ilm Crown of Excellence School | Admissions';
    }

    updateThemeButtonText();
}

function updateThemeButtonText() {
    if (currentLang === 'ar') {
        themeToggle.textContent = isDark ? '☀️ الوضع النهاري' : '🌙 الوضع الليلي';
    } else {
        themeToggle.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
}

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    updateTexts();
});

themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    bodyElement.classList.toggle('dark-mode', isDark);
    updateThemeButtonText();
});
