File Upload and Download App
A simple Flask-based web application that allows users to upload files, which are saved with a unique encrypted filename, and download them. The app includes basic error handling and logging, with files automatically deleted after download.
Features

Upload files with a unique filename (using UUID).
Download uploaded files with the option to save as an attachment.
Automatic file deletion after download.
Logging of upload, download, and error events.
Configurable via a .env file for environment settings.

Prerequisites

Python 3.6 or higher
pip (Python package manager)

Installation

Clone the Repository:

Download or clone this project to your local machine:git clone <repository-url>  # Replace with actual URL if using Git
cd file-upload-download




Install Dependencies:

Install the required Python packages:pip install -r requirements.txt




Set Up Environment Variables:

Create a .env file in the project root with the following content (customize as needed):FLASK_APP=app.py
FLASK_ENV=development
FLASK_DEBUG=1
FLASK_RUN_HOST=0.0.0.0
FLASK_RUN_PORT=5000
UPLOAD_FOLDER=uploads
ALLOWED_EXTENSIONS=*
SECRET_KEY=your-secure-secret-key-here


Replace your-secure-secret-key-here with a strong, unique key (e.g., generated with os.urandom(24).hex()) if planning to add security features like sessions.


Create Upload Directory:

The app creates the uploads directory automatically, but ensure it’s writable by the user running the app.



Running the Application

Start the Server:

Run the Flask app:python app.py




Access the UI:

Open your browser and navigate to http://127.0.0.0:5000.



Usage

Upload a File:
Visit the homepage and use the file input to select a file.
Submit the form to upload. The app will return a JSON response with the unique filename and size.


Download a File:
Use the /download/<filename> endpoint (e.g., http://127.0.0.0:5000/download/<unique-filename>.enc) with the filename from the upload response.
The file will download, and the server will delete it afterward.


Status: Check the terminal for logging messages about uploads, downloads, and errors.

File Structure
file-upload-download/
│
├── static/              # (Optional, not used currently)
│
├── templates/
│   └── index.html       # Main HTML template
│
├── app.py               # Flask application
│
├── uploads/             # Directory for uploaded files
│
├── requirements.txt     # Python dependencies
│
├── .env                 # Environment variables
│
└── README.md            # This file

Customization

Change Port/Host: Update FLASK_RUN_PORT or FLASK_RUN_HOST in the .env file.
Debug Mode: Set FLASK_DEBUG=0 in .env for production.
Upload Folder: Modify UPLOAD_FOLDER in .env to use a different location.
Allowed Extensions: Update ALLOWED_EXTENSIONS in .env with a comma-separated list (e.g., txt,pdf,jpg) to restrict file types.

Troubleshooting

App Not Starting: Ensure all dependencies are installed and the .env file is correctly configured. Check the terminal for error messages.
Upload Fails: Verify the uploads directory is writable. Check logs for "No file part" or "No selected file" errors.
Download Fails: Ensure the filename in the URL matches the uploaded file. Check logs for "File not found" or download errors.
Port Conflict: If port 5000 is in use, change FLASK_RUN_PORT in .env (e.g., to 5001) and restart.

Contributing
Feel free to fork this repository, submit issues, or pull requests for enhancements (e.g., adding file type validation, encryption, or a UI for downloads).
License
This project is open-source. 