import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

const statusConfig = {
  pending:   { badge: 'bg-warning text-dark', label: 'Pending' },
  confirmed: { badge: 'bg-success',            label: 'Confirmed' },
  cancelled: { badge: 'bg-danger',             label: 'Cancelled' },
}

const AdminDashboard = () => {
  const [stats, setStats] = useState(null)
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/admin/stats').then(res => {
      setStats(res.data.stats)
      setRecent(res.data.recentReservations)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
      <div className="spinner-border text-danger"></div>
    </div>
  )

  const cards = [
    { icon: 'bi-people-fill', label: 'Total Users', value: stats?.totalUsers ?? 0, color: '#4361ee', bg: '#eef2ff' },
    { icon: 'bi-calendar-check-fill', label: 'Total Reservations', value: stats?.totalReservations ?? 0, color: '#2a9d8f', bg: '#e8f8f5' },
    { icon: 'bi-clock-fill', label: 'Pending', value: stats?.pendingReservations ?? 0, color: '#e9c46a', bg: '#fffbe6' },
    { icon: 'bi-journal-text', label: 'Menu Items', value: stats?.totalMenuItems ?? 0, color: 'var(--color-primary)', bg: '#fdf3f0' },
  ]

  return (
    <div>
      <div className="admin-page-header">
        <h3 className="admin-page-title">Dashboard</h3>
        <p className="admin-page-sub">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stat Cards */}
      <div className="row g-4 mb-5">
        {cards.map(({ icon, label, value, color, bg }) => (
          <div className="col-sm-6 col-xl-3" key={label}>
            <div className="stat-card">
              <div className="stat-icon-wrapper" style={{ background: bg }}>
                <i className={`bi ${icon}`} style={{ color, fontSize: '1.5rem' }}></i>
              </div>
              <div>
                <div className="stat-value">{value}</div>
                <div className="stat-label">{label}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Reservations */}
      <div className="admin-card">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="mb-0" style={{ fontFamily: 'Playfair Display' }}>Recent Reservations</h5>
          <Link to="/admin/reservations" className="btn btn-sm btn-outline-secondary">View All</Link>
        </div>
        {recent.length === 0 ? (
          <p className="text-muted text-center py-4">No reservations yet.</p>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead style={{ background: '#f8f9fa' }}>
                <tr>
                  <th>Guest</th>
                  <th>Date & Time</th>
                  <th>Guests</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map(r => {
                  const cfg = statusConfig[r.status] || statusConfig.pending
                  return (
                    <tr key={r._id}>
                      <td>
                        <div className="fw-semibold">{r.name}</div>
                        <small className="text-muted">{r.email}</small>
                      </td>
                      <td>
                        <div>{new Date(r.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                        <small className="text-muted">{r.time}</small>
                      </td>
                      <td>{r.guests}</td>
                      <td><span className={`badge ${cfg.badge}`}>{cfg.label}</span></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="row g-4 mt-2">
        {[
          { to: '/admin/menu', icon: 'bi-plus-circle', label: 'Add Menu Item', color: 'var(--color-primary)' },
          { to: '/admin/reservations', icon: 'bi-calendar-check', label: 'Manage Bookings', color: '#2a9d8f' },
          { to: '/admin/users', icon: 'bi-people', label: 'View Users', color: '#4361ee' },
          { to: '/menu', icon: 'bi-eye', label: 'View Site Menu', color: '#6c757d' },
        ].map(({ to, icon, label, color }) => (
          <div className="col-6 col-lg-3" key={label}>
            <Link to={to} className="quick-action-card text-decoration-none">
              <i className={`bi ${icon}`} style={{ fontSize: '1.5rem', color }}></i>
              <span>{label}</span>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AdminDashboard
