/* ===========================
   FILTER MANAGEMENT SYSTEM
   =========================== */

class FilterManager {
    constructor() {
        this.filters = {};
        this.history = [];
        this.currentFile = null;
        this.init();
    }

    init() {
        this.loadFilters();
    }

    async loadFilters() {
        try {
            const response = await fetch(`${CONFIG.API_URL}/filters`);
            const data = await response.json();
            this.filters = data.data || {};
            this.renderFilters();
        } catch (error) {
            console.error('Failed to load filters:', error);
            this.showError('Failed to load filters');
        }
    }

    renderFilters() {
        const container = document.getElementById('filtersContainer');
        if (!container) return;

        container.innerHTML = '';

        // Render image filters
        if (this.filters.image) {
            const imageGroup = this.createFilterGroup('Image Filters', this.filters.image);
            container.appendChild(imageGroup);
        }

        // Render video filters
        if (this.filters.video) {
            const videoGroup = this.createFilterGroup('Video Filters', this.filters.video);
            container.appendChild(videoGroup);
        }
    }

    createFilterGroup(title, filters) {
        const group = document.createElement('div');
        group.className = 'filter-group';

        const heading = document.createElement('h3');
        heading.textContent = title;
        group.appendChild(heading);

        Object.entries(filters).forEach(([key, config]) => {
            const control = this.createFilterControl(key, config);
            group.appendChild(control);
        });

        return group;
    }

    createFilterControl(key, config) {
        const control = document.createElement('div');
        control.className = 'filter-control';

        const label = document.createElement('label');
        label.className = 'filter-label';
        label.textContent = config.label;

        const slider = document.createElement('input');
        slider.type = 'range';
        slider.className = 'filter-slider';
        slider.min = config.min;
        slider.max = config.max;
        slider.step = (config.max - config.min) / 100;
        slider.value = 1;
        slider.id = `filter-${key}`;

        const value = document.createElement('span');
        value.className = 'filter-value';
        value.textContent = config.min;

        slider.addEventListener('input', (e) => {
            value.textContent = parseFloat(e.target.value).toFixed(2);
            this.onFilterChange();
        });

        control.appendChild(label);
        control.appendChild(slider);
        control.appendChild(value);

        return control;
    }

    getActiveFilters() {
        const sliders = document.querySelectorAll('.filter-slider');
        const activeFilters = {};

        sliders.forEach(slider => {
            const value = parseFloat(slider.value);
            if (value > 0) {
                const filterId = slider.id.replace('filter-', '');
                activeFilters[filterId] = value;
            }
        });

        return activeFilters;
    }

    onFilterChange() {
        const filters = this.getActiveFilters();
        this.updateHistory(`Applied filters: ${Object.keys(filters).join(', ')}`);
    }

    resetFilters() {
        const sliders = document.querySelectorAll('.filter-slider');
        sliders.forEach(slider => {
            slider.value = slider.min;
            const value = slider.parentElement.querySelector('.filter-value');
            if (value) {
                value.textContent = slider.min;
            }
        });
        this.updateHistory('Reset all filters');
    }

    applyPreset(presetName) {
        const preset = FILTER_PRESETS[presetName];
        if (!preset) return;

        Object.entries(preset).forEach(([key, value]) => {
            const slider = document.getElementById(`filter-${key}`);
            if (slider) {
                slider.value = value;
                const valueDisplay = slider.parentElement.querySelector('.filter-value');
                if (valueDisplay) {
                    valueDisplay.textContent = parseFloat(value).toFixed(2);
                }
            }
        });

        this.updateHistory(`Applied preset: ${presetName}`);
        this.onFilterChange();
    }

    updateHistory(action) {
        this.history.push({
            timestamp: new Date().toLocaleTimeString(),
            action: action
        });

        // Keep only last 20 items
        if (this.history.length > 20) {
            this.history.shift();
        }

        this.renderHistory();
    }

    renderHistory() {
        const historyContainer = document.getElementById('historyContainer');
        if (!historyContainer) return;

        if (this.history.length === 0) {
            historyContainer.innerHTML = '<div class="no-history">No changes yet</div>';
            return;
        }

        historyContainer.innerHTML = this.history.map(item =>
            `<div class="history-item">${item.timestamp} - ${item.action}</div>`
        ).join('');
    }

    showError(message) {
        console.error(message);
    }
}

// Initialize filter manager
window.filterManager = new FilterManager();
