# Socially - Mini Social Media App

A modern, full-stack social media application built with Django REST Framework and React.

## 🚀 Features

- **Authentication**: JWT-based login, registration, and token refresh.
- **Profiles**: Custom profiles with bios, counts, and post history.
- **Posts**: Create, read, update, and delete posts with image support.
- **Likes**: Optimistic UI like/unlike system.
- **Comments**: Real-time feel comments on posts.
- **Follow System**: Follow/unfollow other users with live count updates.
- **Responsive Design**: Mobile-first, modern UI built with Tailwind CSS.

## 🛠️ Tech Stack

- **Backend**: Django 6.0, Django REST Framework, SimpleJWT, PostgreSQL (psycopg2).
- **Frontend**: React.js (Vite), Tailwind CSS, Framer Motion, Lucide Icons, Axios.

## 📋 Prerequisites

- Python 3.10+
- Node.js 18+
- PostgreSQL database

## ⚙️ Setup Instructions

### Backend Setup

1. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   .\venv\Scripts\activate  # Windows
   ```
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Configure environment variables (create a `.env` file based on the template below):
   ```env
   SECRET_KEY=your_secret_key
   DB_NAME=social_media_db
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=5432
   ```
4. Run migrations:
   ```bash
   python manage.py migrate
   ```
5. Start the server:
   ```bash
   python manage.py runserver
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🏗️ Folder Structure

- `config/`: Django project settings.
- `users/`, `posts/`, `comments/`, `likes/`, `follows/`: Modular backend apps.
- `frontend/src/components/`: Reusable UI components.
- `frontend/src/pages/`: Main application views.
- `frontend/src/context/`: Authentication state management.
- `frontend/src/services/`: API communication layer.
