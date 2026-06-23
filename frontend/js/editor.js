/* ===========================
   EDITOR CORE FUNCTIONALITY
   File Upload, Preview, Processing
   =========================== */

class Editor {
    constructor() {
        this.currentFile = null;
        this.fileType = null;
        this.init();
    }

    init() {
        this.setupUploadArea();
        this.setupButtons();
        this.setupPresets();
    }

    setupUploadArea() {
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

        if (!uploadArea) return;

        uploadArea.addEventListener('click', () => fileInput.click());

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.background = 'rgba(0, 212, 255, 0.15)';
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.background = 'rgba(0, 212, 255, 0.05)';
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.background = 'rgba(0, 212, 255, 0.05)';
            const files = e.dataTransfer.files;
            if (files.length > 0) {
                this.handleFileSelect(files[0]);
            }
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                this.handleFileSelect(e.target.files[0]);
            }
        });
    }

    setupButtons() {
        const resetBtn = document.getElementById('resetBtn');
        const downloadBtn = document.getElementById('downloadBtn');

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                window.filterManager.resetFilters();
            });
        }

        if (downloadBtn) {
            downloadBtn.addEventListener('click', () => {
                this.downloadFile();
            });
        }
    }

    setupPresets() {
        const presetBtns = document.querySelectorAll('.preset-btn');
        presetBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const preset = btn.dataset.preset;
                window.filterManager.applyPreset(preset);
            });
        });
    }

    async handleFileSelect(file) {
        // Validate file
        if (file.size > CONFIG.MAX_FILE_SIZE) {
            this.showError('File size exceeds 100MB limit');
            return;
        }

        const ext = file.name.split('.').pop().toLowerCase();
        const isImage = CONFIG.SUPPORTED_IMAGE_EXTENSIONS.includes(ext);
        const isVideo = CONFIG.SUPPORTED_VIDEO_EXTENSIONS.includes(ext);

        if (!isImage && !isVideo) {
            this.showError('Unsupported file format');
            return;
        }

        this.currentFile = file;
        this.fileType = isImage ? 'image' : 'video';

        // Show preview
        this.showPreview(file);
        this.updateMediaInfo(file);
        this.updateStatus('File loaded successfully');

        // Enable download button
        const downloadBtn = document.getElementById('downloadBtn');
        if (downloadBtn) {
            downloadBtn.disabled = false;
        }

        // Reset filters for new file
        window.filterManager.resetFilters();
    }

    showPreview(file) {
        const previewArea = document.getElementById('previewArea');
        if (!previewArea) return;

        previewArea.innerHTML = '';

        const reader = new FileReader();
        reader.onload = (e) => {
            if (this.fileType === 'image') {
                const img = document.createElement('img');
                img.src = e.target.result;
                previewArea.appendChild(img);
            } else {
                const video = document.createElement('video');
                video.src = e.target.result;
                video.controls = true;
                previewArea.appendChild(video);
            }
        };

        reader.readAsDataURL(file);
    }

    updateMediaInfo(file) {
        const mediaInfo = document.getElementById('mediaInfo');
        if (!mediaInfo) return;

        const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
        mediaInfo.innerHTML = `
            <div class="media-info">
                <strong>${file.name}</strong><br>
                Size: ${sizeMB} MB<br>
                Type: ${this.fileType.toUpperCase()}
            </div>
        `;
    }

    async downloadFile() {
        if (!this.currentFile) return;

        this.updateStatus('Processing...');

        try {
            // Get active filters
            const filters = window.filterManager.getActiveFilters();

            // Upload and process
            const formData = new FormData();
            formData.append('file', this.currentFile);

            const uploadResponse = await fetch(`${CONFIG.API_URL}/upload`, {
                method: 'POST',
                body: formData
            });

            const uploadData = await uploadResponse.json();

            if (!uploadData.success) {
                this.showError(uploadData.message);
                return;
            }

            const filename = uploadData.data.filename;

            // Process file
            const processEndpoint = this.fileType === 'image' ? 
                `${CONFIG.API_URL}/process/image` : 
                `${CONFIG.API_URL}/process/video`;

            const processResponse = await fetch(processEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    filename: filename,
                    filters: filters
                })
            });

            const processData = await processResponse.json();

            if (!processData.success) {
                this.showError(processData.message);
                return;
            }

            // Download processed file
            const resultFile = processData.data.result_file;
            const downloadUrl = `${CONFIG.API_URL}/download/${resultFile}`;

            const link = document.createElement('a');
            link.href = downloadUrl;
            link.download = resultFile;
            link.click();

            this.updateStatus('File processed and downloaded');

        } catch (error) {
            console.error('Error:', error);
            this.showError('Failed to process file');
        }
    }

    updateStatus(message) {
        const statusText = document.getElementById('statusText');
        if (statusText) {
            statusText.textContent = message;
        }
    }

    showError(message) {
        this.updateStatus(`Error: ${message}`);
        console.error(message);
    }
}

// Initialize editor when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.editor = new Editor();
    });
} else {
    window.editor = new Editor();
}
