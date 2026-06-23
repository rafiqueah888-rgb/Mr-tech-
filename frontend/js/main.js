/* ===========================
   MAIN APPLICATION INITIALIZATION
   =========================== */

document.addEventListener('DOMContentLoaded', () => {
    console.log('MediaEdit Pro - Initializing Application');

    // Initialize all managers
    window.editor = window.editor || new Editor();
    window.filterManager = window.filterManager || new FilterManager();
    window.themeManager = window.themeManager || new ThemeManager();

    // Check API connection
    checkAPIConnection();
});

async function checkAPIConnection() {
    try {
        const response = await fetch(`${CONFIG.API_URL}/health`);
        const data = await response.json();

        if (data.status === 'healthy') {
            console.log('✓ API Connection Established');
            updateStatus('Ready');
        }
    } catch (error) {
        console.warn('⚠ API not available. Running in offline mode.');
        updateStatus('Offline Mode');
    }
}

function updateStatus(message) {
    const statusText = document.getElementById('statusText');
    if (statusText) {
        statusText.textContent = message;
    }
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl+Z: Reset filters
    if (e.ctrlKey && e.key === 'z') {
        e.preventDefault();
        if (window.filterManager) {
            window.filterManager.resetFilters();
        }
    }

    // Ctrl+S: Download/Save
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        if (window.editor) {
            window.editor.downloadFile();
        }
    }

    // Ctrl+Shift+T: Toggle theme
    if (e.ctrlKey && e.shiftKey && e.key === 'T') {
        e.preventDefault();
        if (window.themeManager) {
            window.themeManager.toggleTheme();
        }
    }
});

// Prevent accidental page unload while processing
window.addEventListener('beforeunload', (e) => {
    const statusText = document.getElementById('statusText');
    if (statusText && statusText.textContent === 'Processing...') {
        e.preventDefault();
        e.returnValue = '';
    }
});

console.log('%c📸 MediaEdit Pro v1.0.0', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
console.log('%cKeyboard Shortcuts:', 'color: #00d4ff; font-weight: bold;');
console.log('Ctrl+Z - Reset Filters');
console.log('Ctrl+S - Download File');
console.log('Ctrl+Shift+T - Toggle Theme');
