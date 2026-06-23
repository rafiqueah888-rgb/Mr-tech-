/* ===========================
   CONFIGURATION & CONSTANTS
   =========================== */

const CONFIG = {
    API_URL: 'http://localhost:5000/api',
    MAX_FILE_SIZE: 100 * 1024 * 1024, // 100MB
    PREVIEW_SIZE: 400,
    SUPPORTED_IMAGE_EXTENSIONS: ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'],
    SUPPORTED_VIDEO_EXTENSIONS: ['mp4', 'avi', 'mov', 'mkv', 'flv', 'wmv'],
};

// Color presets for dynamic theming
const COLOR_PRESETS = {
    cyan: '#00d4ff',
    magenta: '#ff006e',
    purple: '#8338ec',
    yellow: '#ffbe0b',
    orange: '#fb5607',
    green: '#00d968',
};

// Filter presets for one-click adjustments
const FILTER_PRESETS = {
    vibrant: {
        saturation: 1.5,
        contrast: 1.2,
        brightness: 1.05,
    },
    warm: {
        brightness: 1.1,
        contrast: 1.1,
        saturation: 1.2,
    },
    cool: {
        saturation: 1.3,
        contrast: 1.15,
        brightness: 0.95,
    },
    bw: {
        grayscale: 1,
        contrast: 1.2,
    },
    vintage: {
        sepia: 0.6,
        saturation: 0.8,
        contrast: 1.1,
    },
};
