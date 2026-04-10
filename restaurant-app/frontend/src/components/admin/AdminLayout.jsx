import React, { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const AdminLayout = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: 'bi-speedometer2', end: true },
    { to: '/admin/menu', label: 'Menu Items', icon: 'bi-journal-text' },
    { to: '/admin/reservations', label: 'Reservations', icon: 'bi-calendar-check' },
    { to: '/admin/users', label: 'Users', icon: 'bi-people' },
  ]

  return (
    <div className="admin-wrapper">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <i className="bi bi-cup-hot-fill"></i>
          <span>The Regal Flame</span>
          <span className="badge ms-2" style={{ background: 'var(--color-gold)', color: '#000', fontSize: '0.6rem' }}>ADMIN</span>
        </div>

        <div className="sidebar-user">
          <div className="avatar-circle-lg">{user?.name?.charAt(0).toUpperCase()}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user?.name}</div>
            <div style={{ color: 'var(--color-gold)', fontSize: '0.75rem' }}>Administrator</div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ to, label, icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={() => setSidebarOpen(false)}
            >
              <i className={`bi ${icon}`}></i>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <NavLink to="/" className="sidebar-link">
            <i className="bi bi-house"></i><span>View Site</span>
          </NavLink>
          <button className="sidebar-link w-100 text-start border-0 bg-transparent text-danger" onClick={handleLogout}>
            <i className="bi bi-box-arrow-right"></i><span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)}></div>}

      {/* Main content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <button className="btn btn-sm d-lg-none" onClick={() => setSidebarOpen(!sidebarOpen)} style={{ color: 'var(--color-dark)' }}>
            <i className="bi bi-list fs-4"></i>
          </button>
          <div className="ms-auto d-flex align-items-center gap-3">
            <span style={{ color: '#666', fontSize: '0.9rem' }}>Welcome, {user?.name}</span>
            <div className="avatar-circle-sm">{user?.name?.charAt(0).toUpperCase()}</div>
          </div>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
