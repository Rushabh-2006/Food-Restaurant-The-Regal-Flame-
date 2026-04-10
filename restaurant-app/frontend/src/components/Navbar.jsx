import React, { useState, useRef, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, isLoggedIn, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  const [navOpen, setNavOpen] = useState(false)
  const [dropOpen, setDropOpen] = useState(false)
  const dropRef = useRef(null)

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleLogout = () => {
    logout()
    setDropOpen(false)
    setNavOpen(false)
    navigate('/')
  }

  const closeAll = () => { setNavOpen(false); setDropOpen(false) }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top" style={{ background: 'var(--color-dark)', borderBottom: '2px solid var(--color-gold)', zIndex: 1050 }}>
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/" onClick={closeAll}>
          <i className="bi bi-cup-hot-fill" style={{ color: 'var(--color-gold)', fontSize: '1.4rem' }}></i>
          <span style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: '1.4rem', color: 'var(--color-cream)' }}>
            The Regal Flame
          </span>
        </Link>

        <button className="navbar-toggler border-0" type="button"
          onClick={() => setNavOpen(!navOpen)} aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${navOpen ? 'show' : ''}`}>
          <ul className="navbar-nav mx-auto gap-1">
            {[
              { to: '/', label: 'Home', end: true },
              { to: '/menu', label: 'Menu' },
              { to: '/about', label: 'About' },
              { to: '/contact', label: 'Contact' },
            ].map(({ to, label, end }) => (
              <li className="nav-item" key={to}>
                <NavLink end={end}
                  className={({ isActive }) => `nav-link px-3 ${isActive ? 'active-link' : ''}`}
                  to={to} onClick={closeAll}>
                  {label}
                </NavLink>
              </li>
            ))}
            {isLoggedIn && (
              <li className="nav-item">
                <NavLink className={({ isActive }) => `nav-link px-3 ${isActive ? 'active-link' : ''}`}
                  to="/my-reservations" onClick={closeAll}>
                  My Bookings
                </NavLink>
              </li>
            )}
          </ul>

          <ul className="navbar-nav gap-2 align-items-lg-center">
            {isLoggedIn ? (
              <>
                {isAdmin && (
                  <li className="nav-item">
                    <Link className="btn btn-sm btn-outline-warning" to="/admin" onClick={closeAll}>
                      <i className="bi bi-shield-check me-1"></i>Admin
                    </Link>
                  </li>
                )}
                {/* Pure React dropdown — no Bootstrap JS needed */}
                <li className="nav-item" ref={dropRef} style={{ position: 'relative' }}>
                  <button
                    className="btn d-flex align-items-center gap-2 py-1 px-2"
                    style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '6px', cursor: 'pointer' }}
                    onClick={() => setDropOpen(!dropOpen)}
                  >
                    <div className="avatar-circle">{user?.name?.charAt(0).toUpperCase()}</div>
                    <span className="d-none d-lg-inline" style={{ color: 'var(--color-cream)', fontSize: '0.9rem' }}>{user?.name}</span>
                    <i className="bi bi-chevron-down" style={{ color: '#aaa', fontSize: '0.7rem' }}></i>
                  </button>
                  {dropOpen && (
                    <ul className="dropdown-menu dropdown-menu-dark dropdown-menu-end show"
                      style={{ position: 'absolute', right: 0, top: '110%', minWidth: '180px', border: '1px solid rgba(255,255,255,0.12)' }}>
                      <li><Link className="dropdown-item" to="/profile" onClick={closeAll}><i className="bi bi-person me-2"></i>Profile</Link></li>
                      <li><Link className="dropdown-item" to="/reservation" onClick={closeAll}><i className="bi bi-calendar-check me-2"></i>Book Table</Link></li>
                      <li><Link className="dropdown-item" to="/my-reservations" onClick={closeAll}><i className="bi bi-list-check me-2"></i>My Bookings</Link></li>
                      <li><hr className="dropdown-divider" /></li>
                      <li>
                        <button className="dropdown-item text-danger" onClick={handleLogout}>
                          <i className="bi bi-box-arrow-right me-2"></i>Logout
                        </button>
                      </li>
                    </ul>
                  )}
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login" onClick={closeAll}>Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-sm px-3 py-2" to="/register" onClick={closeAll}
                    style={{ background: 'var(--color-primary)', color: '#fff', borderRadius: '4px' }}>
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
