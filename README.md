The Regal Flame — Restaurant Management System

AWT Project | React + Node.js + MongoDB

Overview

The Regal Flame is a full-stack restaurant management system designed to streamline restaurant operations and enhance customer experience. It provides features such as user authentication, menu management, table reservations, and an admin dashboard for complete control over the system.

This project demonstrates the use of modern web development technologies including React, Node.js, Express, and MongoDB.

Project Structure
restaurant-app/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── seed.js
│   ├── server.js
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   ├── services/
    │   └── styles/
    ├── index.html
    └── vite.config.js
Features
Authentication and Authorization
User registration and login
JWT-based authentication
Role-based access control (Admin and User)
Protected routes for secure navigation
User Features
Browse restaurant menu
Make table reservations
View and cancel reservations
Manage user profile
Admin Features
Dashboard with system statistics
Manage users
Manage reservations
Full CRUD operations on menu items
System Features
RESTful API architecture
Secure password hashing using bcrypt
Form validation on both client and server
Responsive UI for mobile and desktop
Structured error handling
Tech Stack
Frontend
React 18
Vite
React Router v6
Axios
Bootstrap 5
Backend
Node.js
Express.js
Database
MongoDB
Mongoose
Authentication
JSON Web Tokens (JWT)
bcryptjs
Development Tools
nodemon
dotenv
Installation and Setup
Prerequisites
Node.js (v18 or higher)
MongoDB (local installation or MongoDB Atlas)
npm
Backend Setup
cd backend
npm install

Create a .env file and configure the following:

PORT=5000
MONGO_URI=mongodb://localhost:27017/restaurant_db
JWT_SECRET=your_secret_key

Seed initial data:

node seed.js

Run the backend server:

npm run dev

Server will run at:
http://localhost:5000

Frontend Setup
cd frontend
npm install
npm run dev

Frontend will run at:
http://localhost:5173

API Endpoints
Authentication
POST /api/auth/register – Register user
POST /api/auth/login – Login user
GET /api/auth/me – Get current user
PUT /api/auth/profile – Update profile
Menu
GET /api/menu – Get all menu items
GET /api/menu/:id – Get single item
POST /api/menu – Create item (Admin)
PUT /api/menu/:id – Update item (Admin)
DELETE /api/menu/:id – Delete item (Admin)
Reservations
POST /api/reservations – Create reservation
GET /api/reservations/my – Get user reservations
PUT /api/reservations/:id/cancel – Cancel reservation
Admin
GET /api/admin/stats – Dashboard statistics
GET /api/admin/users – Get all users
DELETE /api/admin/users/:id – Delete user
GET /api/admin/reservations – Get all reservations
PUT /api/admin/reservations/:id – Update reservation status
Demo Credentials

Admin

Email: admin@restaurant.com
Password: admin123

User

Email: user@restaurant.com
Password: user123
Future Enhancements
Online payment integration
Real-time table availability
Email and SMS notifications
Order management system
Advanced analytics dashboard
