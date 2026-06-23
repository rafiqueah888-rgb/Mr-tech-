"""
Main Flask Application for Photo/Video Editor
Professional structure with dynamic color management
"""

from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os
from werkzeug.utils import secure_filename
from filters import ImageFilters, VideoFilters
from utils import allowed_file, generate_response
import json

app = Flask(__name__)
CORS(app)

# Configuration
UPLOAD_FOLDER = 'uploads'
PROCESSED_FOLDER = 'processed'
MAX_FILE_SIZE = 100 * 1024 * 1024  # 100MB

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(PROCESSED_FOLDER, exist_ok=True)

app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_FILE_SIZE

# Initialize filter modules
image_filters = ImageFilters()
video_filters = VideoFilters()


@app.route('/api/health', methods=['GET'])
def health():
    """Health check endpoint"""
    return jsonify({'status': 'healthy', 'version': '1.0.0'})


@app.route('/api/filters', methods=['GET'])
def get_available_filters():
    """Get all available filters"""
    filters = {
        'image': image_filters.get_filter_list(),
        'video': video_filters.get_filter_list()
    }
    return jsonify(filters)


@app.route('/api/upload', methods=['POST'])
def upload_file():
    """Upload image or video"""
    if 'file' not in request.files:
        return generate_response(False, 'No file provided', 400)
    
    file = request.files['file']
    if file.filename == '':
        return generate_response(False, 'No file selected', 400)
    
    if not allowed_file(file.filename):
        return generate_response(False, 'Invalid file type', 400)
    
    filename = secure_filename(file.filename)
    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    file.save(filepath)
    
    return generate_response(True, 'File uploaded successfully', 200, 
                           {'filename': filename, 'path': filepath})


@app.route('/api/process/image', methods=['POST'])
def process_image():
    """Process image with filters"""
    try:
        data = request.json
        filename = data.get('filename')
        filters = data.get('filters', {})
        
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        if not os.path.exists(filepath):
            return generate_response(False, 'File not found', 404)
        
        # Apply filters
        result_path = image_filters.apply_filters(filepath, filters, PROCESSED_FOLDER)
        
        return generate_response(True, 'Image processed', 200,
                               {'result_file': os.path.basename(result_path)})
    
    except Exception as e:
        return generate_response(False, str(e), 500)


@app.route('/api/process/video', methods=['POST'])
def process_video():
    """Process video with filters"""
    try:
        data = request.json
        filename = data.get('filename')
        filters = data.get('filters', {})
        
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        if not os.path.exists(filepath):
            return generate_response(False, 'File not found', 404)
        
        # Apply filters
        result_path = video_filters.apply_filters(filepath, filters, PROCESSED_FOLDER)
        
        return generate_response(True, 'Video processing started', 200,
                               {'result_file': os.path.basename(result_path)})
    
    except Exception as e:
        return generate_response(False, str(e), 500)


@app.route('/api/download/<filename>', methods=['GET'])
def download_file(filename):
    """Download processed file"""
    filepath = os.path.join(PROCESSED_FOLDER, filename)
    if not os.path.exists(filepath):
        return generate_response(False, 'File not found', 404)
    
    return send_file(filepath, as_attachment=True)


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
