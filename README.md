☁️ Cloud-Based File Storage System

A secure cloud storage application built using React and Supabase. Users can authenticate with Google, upload files to cloud storage, view uploaded files, and delete files securely.

🚀 Features
Google Authentication (OAuth 2.0)
Secure Cloud File Storage
File Upload Functionality
View Uploaded Files
Delete Files
Cloud-Hosted Backend using Supabase
Responsive User Interface
Session Management
🛠️ Technologies Used
React.js
Supabase
Google OAuth
JavaScript
HTML5
CSS3
📋 Project Objective

The objective of this project is to create a cloud-based file storage system similar to Google Drive that allows users to securely store and manage files online.

🏗️ System Architecture
User
  │
  ▼
React Frontend
  │
  ▼
Google OAuth Authentication
  │
  ▼
Supabase Backend
  │
  ├── Authentication
  └── Storage Bucket
📂 Functionalities
Authentication
Sign in using Google Account
Secure session handling
Logout functionality
File Management
Upload files to cloud storage
View uploaded files
Delete files from storage
Storage
Files are stored in Supabase Storage Buckets
Cloud-based access and management
⚙️ Installation
Clone Repository
git clone YOUR_GITHUB_REPOSITORY_URL
cd cloud-storage-app
Install Dependencies
npm install
Configure Environment Variables

Create a .env file in the project root:

REACT_APP_SUPABASE_URL=YOUR_SUPABASE_URL
REACT_APP_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
Run Application
npm start

Application runs on:

http://localhost:3000
☁️ Supabase Configuration
Authentication
Enable Google Provider
Configure OAuth Redirect URLs
Storage

Create a bucket named:

files

Enable appropriate storage policies for authenticated users.
🔒 Security Features
OAuth 2.0 Authentication
User Session Management
Protected Cloud Storage
Secure API Access via Supabase
📈 Future Enhancements
File Sharing
File Versioning
Folder Management
Search Functionality
Drag-and-Drop Uploads
Storage Usage Analytics
👩‍💻 Author

Banda Usha Lalitha

B.Tech CSE Student

📌 Project Links
GitHub Repository
https://github.com/ushalalitha2006-glitch/cloud-storage-system
Live Demo
https://cloudstoragesystem.netlify.app/
