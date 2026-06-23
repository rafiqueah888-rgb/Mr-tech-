# MediaEdit Pro - Professional Photo & Video Editor

A professional, feature-rich photo and video editing application with dynamic theming, modular filters, and a modern interface.

## 📁 Project Structure

```
photo video editior/
├── backend/
│   ├── app.py              # Main Flask application
│   ├── filters.py          # Image/Video filter modules
│   ├── utils.py            # Utility functions
│   └── requirements.txt    # Python dependencies
│
├── frontend/
│   ├── index.html          # Main HTML interface
│   ├── css/
│   │   ├── style.css       # Main styles (professional layout)
│   │   └── theme.css       # Dynamic theme system
│   ├── js/
│   │   ├── config.js       # Configuration & constants
│   │   ├── theme.js        # Theme manager (colors, dark/light)
│   │   ├── filters.js      # Filter management system
│   │   ├── editor.js       # Core editor functionality
│   │   └── main.js         # Application initialization
│   └── assets/             # Images, icons, etc.
│
└── README.md               # This file
```

## 🚀 Features

### Image Editing
- **Brightness & Contrast** - Adjust exposure and contrast levels
- **Saturation** - Control color intensity
- **Blur** - Apply Gaussian blur
- **Grayscale** - Convert to B&W with intensity control
- **Sepia** - Vintage sepia tone effect
- **Edge Enhance** - Sharpen edges
- **Smooth** - Blur and smooth images
- **Invert** - Invert colors
- **Hue Rotation** - Rotate color spectrum

### Video Editing
- **Video Filter Support** - Extensible video processing
- **Batch Processing** - Process multiple files
- **Progress Tracking** - Real-time processing status

### Dynamic Theme System
- **6 Color Presets** - Cyan, Magenta, Purple, Yellow, Orange, Green
- **Dark/Light Mode** - Automatic or manual toggle
- **Custom Colors** - Color picker for unlimited themes
- **Smooth Transitions** - All theme changes animate smoothly
- **Persistent Storage** - Theme settings saved to localStorage

### Filter Presets
One-click filter combinations:
- **Vibrant** - Saturated, contrasty, bright
- **Warm** - Warm, inviting tones
- **Cool** - Cool, blue-shifted tones
- **Black & White** - Classic monochrome
- **Vintage** - Retro sepia aesthetic

### Professional Interface
- **3-Column Layout** - Upload, Edit, Settings
- **Real-time Preview** - Instant visual feedback
- **Filter History** - Track all adjustments
- **Drag & Drop** - Easy file upload
- **Responsive Design** - Works on all screen sizes
- **Keyboard Shortcuts** - Ctrl+Z (reset), Ctrl+S (save), Ctrl+Shift+T (theme)

## 🛠️ Installation & Setup

### Backend Setup (Python)

1. **Install Python 3.8+**
   ```bash
   python --version
   ```

2. **Navigate to backend directory**
   ```bash
   cd backend
   ```

3. **Create virtual environment** (optional but recommended)
   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # macOS/Linux
   source venv/bin/activate
   ```

4. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run Flask server**
   ```bash
   python app.py
   ```
   Server runs at `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Option A: Use Python HTTP Server**
   ```bash
   python -m http.server 8000
   ```
   Open: `http://localhost:8000`

3. **Option B: Use Live Server (VS Code)**
   - Install Live Server extension
   - Right-click `index.html` → Open with Live Server

## 📋 API Endpoints

### Health & Info
- `GET /api/health` - Server status check
- `GET /api/filters` - Get available filters

### File Operations
- `POST /api/upload` - Upload image/video
- `POST /api/process/image` - Process image with filters
- `POST /api/process/video` - Process video with filters
- `GET /api/download/<filename>` - Download processed file

## 🎨 Customization Guide

### Adding New Filters

1. **Add filter method in `filters.py`:**
   ```python
   def apply_custom_filter(self, img, intensity):
       # Your filter logic here
       return processed_image
   ```

2. **Register in filter list:**
   ```python
   self.filters_list = {
       'custom_filter': {'label': 'Custom', 'min': 0, 'max': 1}
   }
   ```

3. **Add UI control in `filters.js` (auto-generated)**

### Adding New Color Presets

1. **Edit `frontend/js/config.js`:**
   ```javascript
   const COLOR_PRESETS = {
       mycolor: '#hexcode',
   };
   ```

2. **Add CSS theme rule in `frontend/css/theme.css`:**
   ```css
   :root[data-theme-color="#hexcode"] {
       --primary-color: #hexcode;
       --primary-dark: #darkerhex;
   }
   ```

### Styling & Layout

- Main layout: `frontend/css/style.css`
- Colors & themes: `frontend/css/theme.css`
- Customize CSS variables in `:root` section

## 🔧 Configuration

Edit `frontend/js/config.js`:

```javascript
const CONFIG = {
    API_URL: 'http://localhost:5000/api',  // Backend URL
    MAX_FILE_SIZE: 100 * 1024 * 1024,       // 100MB limit
    PREVIEW_SIZE: 400,                       // Preview box size
    // Supported formats...
};
```

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## 🎯 Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Z` | Reset all filters |
| `Ctrl+S` | Download processed file |
| `Ctrl+Shift+T` | Toggle dark/light theme |

## 🐛 Troubleshooting

### API Connection Error
- Ensure Flask server is running on `localhost:5000`
- Check firewall settings
- Verify CORS is enabled

### Large File Processing Slow
- Reduce MAX_FILE_SIZE in config
- Use video codec optimization
- Process in batches

### Theme Not Saving
- Check browser localStorage is enabled
- Clear cache and reload
- Verify browser supports localStorage

## 📦 Dependencies

### Backend
- Flask 2.3.0
- Flask-CORS 4.0.0
- Pillow 10.0.0 (Image processing)
- OpenCV 4.8.0 (Video processing)
- NumPy 1.24.0

### Frontend
- Vanilla JavaScript (no dependencies)
- HTML5 Canvas API
- Modern CSS3

## 🔐 Security Notes

- Files stored temporarily in `uploads/` and `processed/`
- Old files auto-cleaned after 7 days
- Validate file types on both frontend & backend
- Sanitize filenames with `secure_filename()`

## 📈 Performance Tips

1. **Optimize images** before uploading
2. **Use video codecs** (H.264) for better compression
3. **Batch operations** for multiple files
4. **Cache filter results** during previews
5. **Lazy load** filter components

## 🚀 Future Enhancements

- [ ] Batch processing
- [ ] Filter animations
- [ ] Advanced masking tools
- [ ] Layer support
- [ ] Undo/Redo stack
- [ ] Export presets
- [ ] Collaboration features
- [ ] AI-powered filters
- [ ] GPU acceleration
- [ ] Plugin system

## 📝 License

Professional use - All rights reserved

## 👨‍💻 Support

For issues and feature requests, check documentation or debug console (F12).

---

**Made with ❤️ for professional image & video editing**
