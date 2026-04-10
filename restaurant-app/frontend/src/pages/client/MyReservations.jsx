import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

const statusConfig = {
  pending:   { badge: 'bg-warning text-dark', icon: 'bi-clock', label: 'Pending' },
  confirmed: { badge: 'bg-success',            icon: 'bi-check-circle', label: 'Confirmed' },
  cancelled: { badge: 'bg-danger',             icon: 'bi-x-circle', label: 'Cancelled' },
}

const MyReservations = () => {
  const [reservations, setReservations] = useState([])
  const [loading, setLoading] = useState(true)
  const [cancelling, setCancelling] = useState(null)
  const [message, setMessage] = useState('')

  const fetchReservations = async () => {
    try {
      const res = await api.get('/reservations/my')
      setReservations(res.data.reservations)
    } catch {
      setMessage('Failed to load reservations.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchReservations() }, [])

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this reservation?')) return
    setCancelling(id)
    try {
      await api.put(`/reservations/${id}/cancel`)
      setMessage('Reservation cancelled successfully.')
      fetchReservations()
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to cancel.')
    } finally {
      setCancelling(null)
      setTimeout(() => setMessage(''), 3000)
    }
  }

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
      <div className="spinner-border text-danger"></div>
    </div>
  )

  return (
    <>
      <div className="page-header" style={{ minHeight: '200px' }}>
        <div className="page-header-overlay"></div>
        <div className="container text-center page-header-content">
          <h1 className="page-header-title">My Reservations</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>Manage your table bookings</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container">
          {message && (
            <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'} d-flex align-items-center gap-2`}>
              <i className={`bi ${message.includes('success') ? 'bi-check-circle' : 'bi-exclamation-circle'}`}></i>
              {message}
            </div>
          )}

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 style={{ fontFamily: 'Playfair Display' }}>Your Bookings ({reservations.length})</h4>
            <Link to="/reservation" className="btn btn-sm px-4 py-2"
              style={{ background: 'var(--color-primary)', color: '#fff', borderRadius: '4px' }}>
              <i className="bi bi-plus-lg me-1"></i>New Booking
            </Link>
          </div>

          {reservations.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-calendar-x" style={{ fontSize: '4rem', color: '#ddd' }}></i>
              <h5 className="mt-3 text-muted">No reservations yet</h5>
              <p className="text-muted">Book your first table and start your dining journey with us.</p>
              <Link to="/reservation" className="btn btn-primary mt-2"
                style={{ background: 'var(--color-primary)', border: 'none' }}>
                Book a Table
              </Link>
            </div>
          ) : (
            <div className="row g-4">
              {reservations.map(r => {
                const cfg = statusConfig[r.status] || statusConfig.pending
                return (
                  <div className="col-md-6 col-lg-4" key={r._id}>
                    <div className="reservation-card h-100">
                      <div className="reservation-card-header">
                        <div>
                          <h6 className="mb-0">{r.name}</h6>
                          <small style={{ color: '#aaa' }}>{r.email}</small>
                        </div>
                        <span className={`badge ${cfg.badge}`}>
                          <i className={`bi ${cfg.icon} me-1`}></i>{cfg.label}
                        </span>
                      </div>
                      <div className="reservation-card-body">
                        <div className="res-detail"><i className="bi bi-calendar3"></i><span>{new Date(r.date).toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' })}</span></div>
                        <div className="res-detail"><i className="bi bi-clock"></i><span>{r.time}</span></div>
                        <div className="res-detail"><i className="bi bi-people"></i><span>{r.guests} {r.guests === 1 ? 'Guest' : 'Guests'}</span></div>
                        <div className="res-detail"><i className="bi bi-telephone"></i><span>{r.phone}</span></div>
                        {r.specialRequests && (
                          <div className="res-detail align-items-start"><i className="bi bi-chat-dots mt-1"></i><span style={{ fontSize: '0.85rem', color: '#666' }}>{r.specialRequests}</span></div>
                        )}
                      </div>
                      {r.status === 'pending' && (
                        <div className="reservation-card-footer">
                          <button
                            className="btn btn-sm btn-outline-danger w-100"
                            onClick={() => handleCancel(r._id)}
                            disabled={cancelling === r._id}
                          >
                            {cancelling === r._id ? <><span className="spinner-border spinner-border-sm me-1"></span>Cancelling...</> : <><i className="bi bi-x-circle me-1"></i>Cancel Reservation</>}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default MyReservations
