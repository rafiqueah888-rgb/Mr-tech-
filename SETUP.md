"""
Setup and Installation Guide
MediaEdit Pro v1.0.0
"""

# QUICK START GUIDE

## 1. BACKEND SETUP

### Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

### Installation Steps

1. Open Command Prompt/PowerShell
2. Navigate to the project:
   cd "C:\Users\WINDOW 11\Desktop\python code with harry\photo video editior\backend"

3. Create virtual environment (recommended):
   python -m venv venv
   venv\Scripts\activate

4. Install dependencies:
   pip install -r requirements.txt

5. Run the server:
   python app.py

   ✓ Server should start at http://localhost:5000

## 2. FRONTEND SETUP

### Option A: Python HTTP Server (Easiest)
1. Open another Command Prompt
2. Navigate to frontend:
   cd "C:\Users\WINDOW 11\Desktop\python code with harry\photo video editior\frontend"

3. Start server:
   python -m http.server 8000

4. Open browser: http://localhost:8000

### Option B: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click index.html → "Open with Live Server"
3. Browser opens automatically

## 3. VERIFY SETUP

- Backend running: http://localhost:5000/api/health
- Frontend accessible: http://localhost:8000 (or Live Server port)
- Open browser developer console (F12) to check for errors

## 4. FIRST RUN

1. Upload an image or video
2. Adjust filters using sliders
3. Use presets (Vibrant, Warm, Cool, etc.)
4. Change theme colors
5. Download edited file

## TROUBLESHOOTING

### Backend won't start:
- Check Python installation: python --version
- Reinstall dependencies: pip install -r requirements.txt --force-reinstall
- Check port 5000 is free: netstat -an | find "5000"

### Frontend shows "API not available":
- Make sure backend is running on localhost:5000
- Check CORS settings in app.py
- Clear browser cache (Ctrl+Shift+Delete)

### Filters not loading:
- Backend must be running
- Open browser console (F12) to see errors
- Check API response: curl http://localhost:5000/api/filters

### Theme changes not saving:
- Ensure localStorage is enabled
- Try different browser
- Clear website data and reload

## DIRECTORY STRUCTURE

backend/
  ├── app.py              # Main Flask app
  ├── filters.py          # Image/video filters
  ├── utils.py            # Helper functions
  ├── requirements.txt    # Python packages
  ├── uploads/            # Uploaded files (created automatically)
  └── processed/          # Edited files (created automatically)

frontend/
  ├── index.html          # Main interface
  ├── css/
  │   ├── style.css       # Main styling
  │   └── theme.css       # Dynamic themes
  ├── js/
  │   ├── config.js       # Configuration
  │   ├── theme.js        # Theme manager
  │   ├── filters.js      # Filter controls
  │   ├── editor.js       # Core editor
  │   └── main.js         # App initialization
  └── assets/             # Images/icons

## PORT CONFIGURATION

By default:
- Backend (Flask): http://localhost:5000
- Frontend (HTTP Server): http://localhost:8000
- Live Server: http://localhost:5500

To change backend port, edit backend/app.py line:
    app.run(port=5000)  # Change 5000 to your port

Update CONFIG.API_URL in frontend/js/config.js accordingly

## SYSTEM REQUIREMENTS

Minimum:
- OS: Windows 7+, macOS 10.12+, Linux (Ubuntu 18.04+)
- RAM: 2GB
- Disk: 500MB free space
- Browser: Modern (Chrome, Firefox, Safari, Edge)

Recommended:
- OS: Windows 10+, macOS 11+, Linux
- RAM: 4GB+
- Disk: 2GB free space
- GPU: For faster video processing

## NEXT STEPS

1. Read README.md for detailed features
2. Explore filter options and presets
3. Customize theme colors
4. Try keyboard shortcuts (Ctrl+Z, Ctrl+S, Ctrl+Shift+T)
5. Check console (F12) for usage tips

---
Version: 1.0.0
Last Updated: 2026-06-20
"""
