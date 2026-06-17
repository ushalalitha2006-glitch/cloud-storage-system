# ☁️ Cloud-Based File Storage System

A secure and modern cloud storage application inspired by Google Drive, built using **React.js** and **Supabase**. This project allows users to authenticate with Google, upload files to cloud storage, view uploaded files, and manage their stored content through an intuitive web interface.

---

## 📖 Project Overview

Cloud storage has become an essential part of modern computing. This project demonstrates how cloud technologies can be used to build a scalable and secure file management system.

The application integrates Google OAuth authentication with Supabase Storage to provide users with a seamless experience for storing and managing files online.

---

## 🎯 Project Objectives

- Build a cloud-based file storage application.
- Implement secure user authentication using OAuth 2.0.
- Store and manage files in cloud storage.
- Provide a user-friendly interface for file operations.
- Demonstrate practical cloud computing concepts.

---

## ✨ Features

### 🔐 Authentication
- Google Sign-In using OAuth 2.0
- Secure session management
- Logout functionality

### ☁️ Cloud Storage
- Upload files to cloud storage
- Retrieve uploaded files
- Delete files from storage
- Secure cloud-based file management

### 🎨 User Interface
- Modern responsive design
- Clean dashboard layout
- Real-time file updates
- Easy navigation

### 🛡️ Security
- OAuth-based authentication
- Protected cloud resources
- Secure API communication
- User session handling

---

## 🏗️ System Architecture

```text
+------------------+
|      User        |
+------------------+
          |
          v
+------------------+
| React Frontend   |
+------------------+
          |
          v
+------------------+
| Google OAuth     |
| Authentication   |
+------------------+
          |
          v
+------------------+
|    Supabase      |
| Authentication   |
| + Storage Bucket |
+------------------+
          |
          v
+------------------+
| Cloud File Store |
+------------------+
```

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| React.js | Frontend Development |
| JavaScript | Application Logic |
| HTML5 | Structure |
| CSS3 | Styling |
| Supabase | Backend as a Service |
| Supabase Storage | Cloud File Storage |
| Google OAuth | Authentication |
| Git & GitHub | Version Control |
| Netlify | Deployment |

---

## 📂 Project Structure

```text
cloud-storage-app/
│
├── public/
│
├── src/
│   ├── App.js
│   ├── App.css
│   ├── supabaseClient.js
│   ├── index.js
│   └── ...
│
├── .env
├── package.json
├── README.md
└── .gitignore
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/cloud-storage-system.git
cd cloud-storage-system
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Environment Variables

Create a `.env` file in the project root directory.

```env
REACT_APP_SUPABASE_URL=YOUR_SUPABASE_URL
REACT_APP_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

---

### 4️⃣ Run the Application

```bash
npm start
```

Application will run on:

```text
http://localhost:3000
```

---

## ☁️ Supabase Setup

### Create a Supabase Project

1. Create a project on Supabase.
2. Enable Google Authentication.
3. Configure OAuth credentials.
4. Create a storage bucket named:

```text
files
```

5. Configure Storage Policies for authenticated users.

---

## 🔑 Authentication Flow

```text
User
  |
  v
Google Sign In
  |
  v
Google OAuth
  |
  v
Supabase Authentication
  |
  v
Authenticated Session
  |
  v
Dashboard Access
```

---

## 📤 File Upload Workflow

```text
Select File
     |
     v
Upload Button
     |
     v
Supabase Storage Bucket
     |
     v
Stored in Cloud
     |
     v
Visible in Dashboard
```

---

## 🧪 Testing

The application has been tested for:

- User Authentication
- File Upload
- File Listing
- File Deletion
- Session Persistence
- Logout Functionality
- Cloud Storage Integration

---

## 🚀 Deployment

The application can be deployed using:

- Netlify
- Vercel
- Render

### Build for Production

```bash
npm run build
```

---

## 📈 Future Enhancements

### Planned Features

- File Sharing
- Folder Management
- File Versioning
- File Preview
- Search Functionality
- Drag-and-Drop Upload
- Storage Analytics Dashboard
- User Profile Management

---

## 💡 Learning Outcomes

Through this project, the following cloud computing concepts were implemented and understood:

- Cloud Storage Services
- OAuth 2.0 Authentication
- Backend as a Service (BaaS)
- Cloud Security Practices
- Storage Management
- Frontend-Backend Integration
- Cloud Application Deployment

---

## 📋 Internship Project Details

**Project Title:** Cloud-Based File Storage System

**Domain:** Cloud Computing

**Technology Stack:** React.js, Supabase, Google OAuth

**Project Type:** Cloud-Based Web Application

**Status:** Completed ✅

---

## 👩‍💻 Author

### Banda Usha Lalitha

B.Tech – Computer Science and Engineering

Cloud Computing Internship Project

---

## 🔗 Project Links

### GitHub Repository

https://github.com/ushalalitha2006-glitch/cloud-storage-system.git

### Live Demo

https://cloudstoragesystem.netlify.app/

---

### ⭐ If you found this project useful, consider giving it a star on GitHub.
