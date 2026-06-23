/* ===========================
   THEME MANAGEMENT SYSTEM
   Dynamic Color & Dark/Light Mode
   =========================== */

class ThemeManager {
    constructor() {
        this.isDarkMode = true;
        this.currentColor = '#00d4ff';
        this.init();
    }

    init() {
        this.loadTheme();
        this.setupEventListeners();
        this.applyTheme();
    }

    loadTheme() {
        // Load from localStorage
        const savedTheme = localStorage.getItem('theme');
        const savedColor = localStorage.getItem('themeColor');

        if (savedTheme) {
            this.isDarkMode = savedTheme === 'dark';
        } else {
            this.isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
        }

        if (savedColor) {
            this.currentColor = savedColor;
        }
    }

    setupEventListeners() {
        const themeToggle = document.getElementById('themeToggle');
        const colorPicker = document.getElementById('colorPicker');

        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        if (colorPicker) {
            colorPicker.addEventListener('change', (e) => this.setColor(e.target.value));
            colorPicker.value = this.currentColor;
        }
    }

    applyTheme() {
        const html = document.documentElement;

        // Apply dark/light theme
        if (this.isDarkMode) {
            html.classList.remove('light-theme');
        } else {
            html.classList.add('light-theme');
        }

        // Apply color theme
        html.style.setProperty('--primary-color', this.currentColor);
        this.updatePrimaryDark();

        // Update color picker
        const colorPicker = document.getElementById('colorPicker');
        if (colorPicker) {
            colorPicker.value = this.currentColor;
        }
    }

    toggleTheme() {
        this.isDarkMode = !this.isDarkMode;
        this.saveTheme();
        this.applyTheme();

        // Update theme icon
        const icon = document.querySelector('.theme-icon');
        if (icon) {
            icon.textContent = this.isDarkMode ? '🌙' : '☀️';
        }
    }

    setColor(color) {
        this.currentColor = color;
        this.saveTheme();
        this.applyTheme();
    }

    updatePrimaryDark() {
        // Calculate darker shade of primary color
        const hex = this.currentColor.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);

        const darkR = Math.max(0, r - 50);
        const darkG = Math.max(0, g - 50);
        const darkB = Math.max(0, b - 50);

        const darkColor = `#${darkR.toString(16).padStart(2, '0')}${darkG.toString(16).padStart(2, '0')}${darkB.toString(16).padStart(2, '0')}`;
        document.documentElement.style.setProperty('--primary-dark', darkColor);
    }

    saveTheme() {
        localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
        localStorage.setItem('themeColor', this.currentColor);
    }

    applyPreset(presetColor) {
        if (COLOR_PRESETS[presetColor]) {
            this.setColor(COLOR_PRESETS[presetColor]);
        }
    }
}

// Initialize theme manager when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.themeManager = new ThemeManager();
    });
} else {
    window.themeManager = new ThemeManager();
}
