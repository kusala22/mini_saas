# Mini SaaS Task Management System

A full-stack application built for secure multi-user authentication and private task management.

## 🚀 Tech Stack

- **Frontend:** React (Vite) + Tailwind CSS + Axios + React Router v6
- **Backend:** Node.js + Express.js
- **Database:** PostgreSQL + Sequelize ORM
- **Auth:** JWT (JSON Web Tokens) + bcrypt

## 📁 Folder Structure

```
Mini-SaaS-Task-App/
├── backend/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── context/
    │   ├── App.jsx
    │   └── index.css
    └── package.json
```

## 🛠️ Prerequisites

- Node.js (v16+)
- PostgreSQL installed and running

## ⚙️ Backend Setup

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Create the `saas_tasks` database in PostgreSQL:
   ```sql
   CREATE DATABASE saas_tasks;
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```

## 🌐 Frontend Setup

1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## 🗄️ Environment Variables (`.env`)

```ini
DB_HOST=localhost            # DB Host (default: localhost)
DB_PORT=5432                 # DB Port (default: 5432)
DB_NAME=saas_tasks           # Your PostgreSQL database name
DB_USER=postgres             # Your DB username
DB_PASSWORD=yourpassword     # Your DB password
JWT_SECRET=super_secret_key  # Secret key for JWT signing
PORT=5000                    # Express server port
```

## 📚 API Endpoints

### Auth
- `POST /api/auth/signup` - Register a new user (`email`, `password`)
- `POST /api/auth/login` - Authenticate an existing user (`email`, `password`)

### Tasks (Protected - Requires Bearer Token)
- `GET /api/tasks` - Fetch logged-in user's tasks
- `POST /api/tasks` - Create a new task (`title`, `description`)
- `PUT /api/tasks/:id` - Update task by ID (`title`, `description`, `status`)
- `DELETE /api/tasks/:id` - Delete task by ID

## 🚀 Deployment Guide

1. **Backend (Render):**
   - Push your code to GitHub.
   - Link the repository to Render as a "Web Service".
   - Setup Environment Variables in the Render dashboard.
   - Set build command to `npm install` and start command to `node server.js`.

2. **Frontend (Vercel):**
   - Import your repository on Vercel.
   - Adjust the Root Directory to `frontend`.
   - Vercel automatically detects Vite and configures the build setting.
   - Click Deploy.

3. **Database (Supabase):**
   - Create a new project in Supabase.
   - Go to settings > Database and grab the connection string.
   - Add this connection string to your Render environment variables.
