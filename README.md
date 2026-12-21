# Online Complaint Management System (ABA FSD Project)

A full-stack MERN application where users can register, submit complaints, track complaint status, and administrators can review and update complaints.

## Technology
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB Atlas / MongoDB
- Authentication: JWT + bcrypt
- Styling: CSS

## Requirements
- Node.js 18 or newer
- npm
- MongoDB Atlas account (or local MongoDB)
- Git

## 1. Configure the backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env` and set:
```env
PORT=5000
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER/complaint_portal?retryWrites=true&w=majority
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
Do not upload `.env` to GitHub.

## 2. Start the backend
```bash
npm run dev
```
Backend runs at http://localhost:5000

## 3. Configure and start the frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the URL shown by Vite (normally http://localhost:5173).

## 4. Create an administrator
1. Register a normal account through the website.
2. In MongoDB Atlas, open Database > Browse Collections > `complaint_portal` > `users`.
3. Find your user document and change `role` from `user` to `admin`.
4. Sign out and sign in again. The Admin Dashboard will appear.

Never expose database credentials or JWT secrets in screenshots or GitHub.

## Features
- User registration and login
- JWT-protected API routes
- Submit complaints with category, title, description and location
- View and track own complaints
- Complaint status: Pending, In Progress, Resolved, Rejected
- Admin dashboard to view all complaints and update status
- Search and filter complaints
- Responsive layout

## API overview
| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register |
| POST | `/api/auth/login` | Public | Login |
| GET | `/api/auth/me` | Logged in | Current user |
| POST | `/api/complaints` | User | Create complaint |
| GET | `/api/complaints/my` | User | List own complaints |
| GET | `/api/complaints` | Admin | List all complaints |
| PATCH | `/api/complaints/:id/status` | Admin | Update status |
| GET | `/api/health` | Public | API health |

## GitHub upload
From the project root:
```bash
git init
git add .
git commit -m "Initial commit - Online Complaint Management System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/online-complaint-management-system.git
git push -u origin main
```
Create an empty repository on GitHub first. Do not select README/license/gitignore initialization if using the commands above.

## Project structure
```text
online-complaint-management-system/
  backend/
    src/
      config/db.js
      middleware/auth.js
      models/User.js
      models/Complaint.js
      routes/authRoutes.js
      routes/complaintRoutes.js
      server.js
    .env.example
    .gitignore
    package.json
  frontend/
    src/
      components/Navbar.jsx
      context/AuthContext.jsx
      pages/Login.jsx
      pages/Register.jsx
      pages/UserDashboard.jsx
      pages/AdminDashboard.jsx
      App.jsx
      main.jsx
      styles.css
    index.html
    package.json
    vite.config.js
  .gitignore
  README.md
```
