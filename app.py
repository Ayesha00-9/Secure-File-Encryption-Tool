from flask import Flask, render_template, request, send_file, jsonify
import os
import uuid
import logging
from werkzeug.utils import secure_filename

app = Flask(__name__)
logging.basicConfig(level=logging.DEBUG)

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'*'}  # Temporarily allow all file types for testing
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

# Ensure upload directory exists
if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        logging.error('No file part in request')
        return jsonify({'error': 'No file part'}), 400
    file = request.files['file']
    if file.filename == '':
        logging.error('No selected file')
        return jsonify({'error': 'No selected file'}), 400
    if file:
        filename = secure_filename(f"{uuid.uuid4()}-{file.filename}.enc")
        file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        try:
            file.save(file_path)
            file_size = os.path.getsize(file_path)
            logging.info(f'File saved successfully as {filename}, size: {file_size} bytes')
            return jsonify({'filename': filename, 'size': file_size}), 200
        except Exception as e:
            logging.error(f'Failed to save file: {e}')
            return jsonify({'error': f'Failed to save file: {str(e)}'}), 500
    logging.error(f'File processing failed for: {file.filename}')
    return jsonify({'error': 'File processing failed'}), 400

@app.route('/download/<filename>')
def download_file(filename):
    file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
    if os.path.exists(file_path):
        try:
            response = send_file(file_path, as_attachment=True, download_name=filename)
            @response.call_on_close
            def remove_file():
                if os.path.exists(file_path):
                    os.remove(file_path)
                    logging.info(f'File {filename} deleted')
            return response
        except Exception as e:
            logging.error(f'Error downloading file: {e}')
            return str(e), 500
    logging.error(f'File not found: {file_path}')
    return 'File not found', 404

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)