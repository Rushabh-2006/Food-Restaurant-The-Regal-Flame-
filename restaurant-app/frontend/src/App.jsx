import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'

// Layout components
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import AdminRoute from './components/AdminRoute.jsx'

// Client pages
import Home from './pages/client/Home.jsx'
import Menu from './pages/client/Menu.jsx'
import About from './pages/client/About.jsx'
import Contact from './pages/client/Contact.jsx'
import Login from './pages/client/Login.jsx'
import Register from './pages/client/Register.jsx'
import Reservation from './pages/client/Reservation.jsx'
import MyReservations from './pages/client/MyReservations.jsx'
import Profile from './pages/client/Profile.jsx'

// Admin pages
import AdminLayout from './components/admin/AdminLayout.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'
import AdminMenu from './pages/admin/AdminMenu.jsx'
import AdminReservations from './pages/admin/AdminReservations.jsx'
import AdminUsers from './pages/admin/AdminUsers.jsx'

const ClientLayout = ({ children }) => (
  <>
    <Navbar />
    <main>{children}</main>
    <Footer />
  </>
)

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public client routes */}
          <Route path="/" element={<ClientLayout><Home /></ClientLayout>} />
          <Route path="/menu" element={<ClientLayout><Menu /></ClientLayout>} />
          <Route path="/about" element={<ClientLayout><About /></ClientLayout>} />
          <Route path="/contact" element={<ClientLayout><Contact /></ClientLayout>} />
          <Route path="/login" element={<ClientLayout><Login /></ClientLayout>} />
          <Route path="/register" element={<ClientLayout><Register /></ClientLayout>} />

          {/* Protected client routes */}
          <Route path="/reservation" element={
            <ProtectedRoute>
              <ClientLayout><Reservation /></ClientLayout>
            </ProtectedRoute>
          } />
          <Route path="/my-reservations" element={
            <ProtectedRoute>
              <ClientLayout><MyReservations /></ClientLayout>
            </ProtectedRoute>
          } />
          <Route path="/profile" element={
            <ProtectedRoute>
              <ClientLayout><Profile /></ClientLayout>
            </ProtectedRoute>
          } />

          {/* Admin routes */}
          <Route path="/admin" element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }>
            <Route index element={<AdminDashboard />} />
            <Route path="menu" element={<AdminMenu />} />
            <Route path="reservations" element={<AdminReservations />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
