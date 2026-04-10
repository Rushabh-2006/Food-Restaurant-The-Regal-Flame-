# 🍽️ La Maison — Restaurant Management System
### AWT Project | React + Node.js + MongoDB

---

## 📁 Project Structure

```
restaurant-app/
├── backend/                    # Node.js + Express API
│   ├── config/db.js            # MongoDB connection
│   ├── controllers/            # Business logic
│   │   ├── authController.js
│   │   ├── menuController.js
│   │   ├── reservationController.js
│   │   └── adminController.js
│   ├── middleware/auth.js       # JWT + role guard
│   ├── models/                  # Mongoose schemas
│   │   ├── User.js
│   │   ├── MenuItem.js
│   │   └── Reservation.js
│   ├── routes/                  # Express routes
│   │   ├── authRoutes.js
│   │   ├── menuRoutes.js
│   │   ├── reservationRoutes.js
│   │   └── adminRoutes.js
│   ├── seed.js                  # Seed initial data
│   ├── server.js                # Entry point
│   ├── .env                     # Environment variables
│   └── package.json
│
└── frontend/                   # React + Vite
    ├── src/
    │   ├── App.jsx              # Router + layout setup
    │   ├── main.jsx             # Entry point
    │   ├── context/
    │   │   └── AuthContext.jsx  # Global auth state
    │   ├── services/
    │   │   └── api.js           # Axios instance
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── AdminRoute.jsx
    │   │   └── admin/AdminLayout.jsx
    │   ├── pages/
    │   │   ├── client/          # Public + user pages
    │   │   │   ├── Home.jsx
    │   │   │   ├── Menu.jsx
    │   │   │   ├── Login.jsx
    │   │   │   ├── Register.jsx
    │   │   │   ├── Reservation.jsx
    │   │   │   ├── MyReservations.jsx
    │   │   │   ├── Profile.jsx
    │   │   │   ├── About.jsx
    │   │   │   └── Contact.jsx
    │   │   └── admin/           # Admin-only pages
    │   │       ├── AdminDashboard.jsx
    │   │       ├── AdminMenu.jsx
    │   │       ├── AdminReservations.jsx
    │   │       └── AdminUsers.jsx
    │   └── styles/
    │       └── style.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## ⚡ Quick Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm

---

### Step 1 — Backend Setup

```bash
cd backend
npm install
```

Edit `.env` if needed:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/restaurant_db
JWT_SECRET=your_super_secret_jwt_key_change_in_production_2024
```

Seed the database with demo data:
```bash
node seed.js
```

Start backend server:
```bash
npm run dev     # development (nodemon)
# OR
npm start       # production
```

Backend runs at: `http://localhost:5000`

---

### Step 2 — Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 🔑 Demo Login Credentials

| Role  | Email                   | Password  |
|-------|-------------------------|-----------|
| Admin | admin@restaurant.com    | admin123  |
| User  | user@restaurant.com     | user123   |

---

## 🌐 API Endpoints

### Auth
| Method | Route              | Access  | Description       |
|--------|--------------------|---------|-------------------|
| POST   | /api/auth/register | Public  | Register user     |
| POST   | /api/auth/login    | Public  | Login user        |
| GET    | /api/auth/me       | Private | Get my profile    |
| PUT    | /api/auth/profile  | Private | Update profile    |

### Menu
| Method | Route          | Access       | Description        |
|--------|----------------|--------------|--------------------|
| GET    | /api/menu      | Public       | Get all items      |
| GET    | /api/menu/:id  | Public       | Get single item    |
| POST   | /api/menu      | Admin only   | Create item        |
| PUT    | /api/menu/:id  | Admin only   | Update item        |
| DELETE | /api/menu/:id  | Admin only   | Delete item        |

### Reservations
| Method | Route                       | Access  | Description         |
|--------|-----------------------------|---------|---------------------|
| POST   | /api/reservations           | Private | Create reservation  |
| GET    | /api/reservations/my        | Private | Get my reservations |
| PUT    | /api/reservations/:id/cancel| Private | Cancel reservation  |

### Admin
| Method | Route                         | Access | Description             |
|--------|-------------------------------|--------|-------------------------|
| GET    | /api/admin/stats              | Admin  | Dashboard statistics    |
| GET    | /api/admin/users              | Admin  | Get all users           |
| DELETE | /api/admin/users/:id          | Admin  | Delete user             |
| GET    | /api/admin/reservations       | Admin  | Get all reservations    |
| PUT    | /api/admin/reservations/:id   | Admin  | Update status           |

---

## 🛠️ Tech Stack

| Layer       | Technology                              |
|-------------|----------------------------------------|
| Frontend    | React 18, Vite, React Router v6, Axios |
| Styling     | Bootstrap 5, Bootstrap Icons, CSS Vars |
| Backend     | Node.js, Express.js                    |
| Database    | MongoDB, Mongoose                      |
| Auth        | JWT (jsonwebtoken), bcryptjs           |
| Dev Tools   | nodemon, dotenv                        |

---

## ✅ Features Implemented

- **JWT Authentication** — Login, Register, Auto-logout
- **Role-Based Access** — User / Admin roles
- **Protected Routes** — Client + Admin guards in React
- **Menu CRUD** — Admin can add/edit/delete menu items
- **Reservation System** — Book tables, view, cancel
- **Admin Dashboard** — Stats, recent bookings, user management
- **Form Validation** — Client-side + server-side
- **Responsive Design** — Mobile-friendly throughout
- **Password Hashing** — bcrypt in User model pre-save
- **Error Handling** — try/catch + HTTP status codes
