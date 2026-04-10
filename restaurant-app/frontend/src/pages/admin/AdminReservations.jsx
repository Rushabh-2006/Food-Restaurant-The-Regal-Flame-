import React, { useState, useEffect } from 'react'
import api from '../../services/api'

const statusConfig = {
  pending:   { badge: 'bg-warning text-dark', label: 'Pending' },
  confirmed: { badge: 'bg-success',            label: 'Confirmed' },
  cancelled: { badge: 'bg-danger',             label: 'Cancelled' },
}

const AdminReservations = () => {
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(null)
  const [filter, setFilter] = useState('all')
  const [message, setMessage] = useState({ text: '', type: '' })

  const fetchReservations = async () => {
    try {
      const res = await api.get('/admin/reservations')
      setReservations(res.data.reservations)
    } catch { } finally { setLoading(false) }
  }

  useEffect(() => { fetchReservations() }, [])

  const showMsg = (text, type = 'success') => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: '', type: '' }), 3000)
  }

  const updateStatus = async (id, status) => {
    setUpdating(id + status)
    try {
      await api.put(`/admin/reservations/${id}`, { status })
      showMsg(`Reservation ${status} successfully!`)
      fetchReservations()
    } catch (err) {
      showMsg(err.response?.data?.message || 'Update failed.', 'danger')
    } finally { setUpdating(null) }
  }

  const filtered = filter === 'all' ? reservations : reservations.filter(r => r.status === filter)

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
      <div className="spinner-border text-danger"></div>
    </div>
  )

  return (
    <div>
      <div className="admin-page-header">
        <h3 className="admin-page-title">Reservations</h3>
        <p className="admin-page-sub">Manage all table bookings</p>
      </div>

      {message.text && (
        <div className={`alert alert-${message.type} d-flex align-items-center gap-2`}>
          <i className={`bi ${message.type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle'}`}></i>
          {message.text}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="d-flex gap-2 mb-4 flex-wrap">
        {['all', 'pending', 'confirmed', 'cancelled'].map(f => (
          <button key={f} className={`btn btn-sm ${filter === f ? 'btn-dark' : 'btn-outline-secondary'}`}
            onClick={() => setFilter(f)}
            style={{ textTransform: 'capitalize', minWidth: '90px' }}>
            {f === 'all' ? `All (${reservations.length})` : `${f.charAt(0).toUpperCase() + f.slice(1)} (${reservations.filter(r => r.status === f).length})`}
          </button>
        ))}
      </div>

      <div className="admin-card">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead style={{ background: '#f8f9fa' }}>
              <tr>
                <th>Guest</th>
                <th>Contact</th>
                <th>Date & Time</th>
                <th>Guests</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-4 text-muted">No reservations found.</td></tr>
              ) : filtered.map(r => {
                const cfg = statusConfig[r.status] || statusConfig.pending
                return (
                  <tr key={r._id}>
                    <td>
                      <div className="fw-semibold">{r.name}</div>
                      <small className="text-muted">{r.user?.email || r.email}</small>
                      {r.specialRequests && (
                        <div><small className="text-muted" style={{ fontStyle: 'italic' }}>"{r.specialRequests}"</small></div>
                      )}
                    </td>
                    <td>
                      <div>{r.email}</div>
                      <small className="text-muted">{r.phone}</small>
                    </td>
                    <td>
                      <div>{new Date(r.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</div>
                      <small className="text-muted">{r.time}</small>
                    </td>
                    <td><span className="badge bg-light text-dark border">{r.guests} pax</span></td>
                    <td><span className={`badge ${cfg.badge}`}>{cfg.label}</span></td>
                    <td className="text-center">
                      {r.status === 'pending' && (
                        <div className="d-flex gap-1 justify-content-center">
                          <button className="btn btn-sm btn-success" title="Confirm"
                            onClick={() => updateStatus(r._id, 'confirmed')}
                            disabled={updating === r._id + 'confirmed'}>
                            {updating === r._id + 'confirmed' ? <span className="spinner-border spinner-border-sm"></span> : <i className="bi bi-check-lg"></i>}
                          </button>
                          <button className="btn btn-sm btn-danger" title="Cancel"
                            onClick={() => updateStatus(r._id, 'cancelled')}
                            disabled={updating === r._id + 'cancelled'}>
                            {updating === r._id + 'cancelled' ? <span className="spinner-border spinner-border-sm"></span> : <i className="bi bi-x-lg"></i>}
                          </button>
                        </div>
                      )}
                      {r.status === 'confirmed' && (
                        <button className="btn btn-sm btn-outline-danger" title="Cancel"
                          onClick={() => updateStatus(r._id, 'cancelled')}
                          disabled={updating === r._id + 'cancelled'}>
                          Cancel
                        </button>
                      )}
                      {r.status === 'cancelled' && (
                        <button className="btn btn-sm btn-outline-success" title="Re-confirm"
                          onClick={() => updateStatus(r._id, 'confirmed')}
                          disabled={updating === r._id + 'confirmed'}>
                          Re-confirm
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminReservations
