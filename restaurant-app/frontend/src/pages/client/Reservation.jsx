import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api'

const TIME_SLOTS = ['11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM']

const Reservation = () => {
  const { user } = useAuth()
  const [form, setForm] = useState({
    name: user?.name || '', email: user?.email || '', phone: user?.phone || '',
    date: '', time: '', guests: 2, specialRequests: ''
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [apiError, setApiError] = useState('')

  const today = new Date().toISOString().split('T')[0]

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email is required'
    if (!form.phone || !/^[0-9]{10}$/.test(form.phone)) errs.phone = 'Valid 10-digit phone is required'
    if (!form.date) errs.date = 'Date is required'
    else if (form.date < today) errs.date = 'Date cannot be in the past'
    if (!form.time) errs.time = 'Time slot is required'
    if (!form.guests || form.guests < 1 || form.guests > 20) errs.guests = 'Guests must be between 1 and 20'
    return errs
  }

  const handleChange = e => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: '' })
    setApiError('')
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    try {
      await api.post('/reservations', { ...form, guests: Number(form.guests) })
      setSuccess(true)
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to create reservation.')
    } finally {
      setLoading(false)
    }
  }

  if (success) return (
    <div className="auth-page">
      <div className="auth-card text-center">
        <div style={{ fontSize: '4rem', color: '#28a745', marginBottom: '1rem' }}>
          <i className="bi bi-check-circle-fill"></i>
        </div>
        <h3 style={{ fontFamily: 'Playfair Display', color: 'var(--color-dark)' }}>Reservation Confirmed!</h3>
        <p className="text-muted my-3">Your table has been booked successfully. We look forward to welcoming you!</p>
        <div className="reservation-summary p-3 rounded mb-4" style={{ background: 'var(--color-cream)', textAlign: 'left' }}>
          <p className="mb-1"><strong>Name:</strong> {form.name}</p>
          <p className="mb-1"><strong>Date:</strong> {form.date}</p>
          <p className="mb-1"><strong>Time:</strong> {form.time}</p>
          <p className="mb-0"><strong>Guests:</strong> {form.guests}</p>
        </div>
        <div className="d-flex gap-3 justify-content-center flex-wrap">
          <Link to="/my-reservations" className="btn btn-primary px-4" style={{ background: 'var(--color-primary)', border: 'none' }}>
            View My Bookings
          </Link>
          <button className="btn btn-outline-secondary px-4" onClick={() => { setSuccess(false); setForm({ name: user?.name || '', email: user?.email || '', phone: '', date: '', time: '', guests: 2, specialRequests: '' }) }}>
            Book Another
          </button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <div className="page-header">
        <div className="page-header-overlay"></div>
        <div className="container text-center page-header-content">
          <span className="section-tag">Reserve Your Spot</span>
          <h1 className="page-header-title">Book a Table</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>Reserve your perfect dining experience with us</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card shadow-sm border-0 p-4 p-md-5">
                {apiError && (
                  <div className="alert alert-danger d-flex align-items-center gap-2">
                    <i className="bi bi-exclamation-circle-fill"></i><span>{apiError}</span>
                  </div>
                )}
                <form onSubmit={handleSubmit} noValidate>
                  <h5 className="mb-4" style={{ fontFamily: 'Playfair Display', color: 'var(--color-primary)' }}>
                    <i className="bi bi-person-lines-fill me-2"></i>Personal Information
                  </h5>
                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Full Name *</label>
                      <input type="text" name="name" className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                        value={form.name} onChange={handleChange} placeholder="Your name" />
                      {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">Phone Number *</label>
                      <input type="tel" name="phone" className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                        value={form.phone} onChange={handleChange} placeholder="10-digit phone" />
                      {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Email Address *</label>
                      <input type="email" name="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                        value={form.email} onChange={handleChange} placeholder="your@email.com" />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>
                  </div>

                  <h5 className="mb-4" style={{ fontFamily: 'Playfair Display', color: 'var(--color-primary)' }}>
                    <i className="bi bi-calendar3 me-2"></i>Booking Details
                  </h5>
                  <div className="row g-3 mb-4">
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Date *</label>
                      <input type="date" name="date" className={`form-control ${errors.date ? 'is-invalid' : ''}`}
                        value={form.date} onChange={handleChange} min={today} />
                      {errors.date && <div className="invalid-feedback">{errors.date}</div>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Time Slot *</label>
                      <select name="time" className={`form-select ${errors.time ? 'is-invalid' : ''}`}
                        value={form.time} onChange={handleChange}>
                        <option value="">Select time</option>
                        {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      {errors.time && <div className="invalid-feedback">{errors.time}</div>}
                    </div>
                    <div className="col-md-4">
                      <label className="form-label fw-semibold">Number of Guests *</label>
                      <input type="number" name="guests" className={`form-control ${errors.guests ? 'is-invalid' : ''}`}
                        value={form.guests} onChange={handleChange} min={1} max={20} />
                      {errors.guests && <div className="invalid-feedback">{errors.guests}</div>}
                    </div>
                    <div className="col-12">
                      <label className="form-label fw-semibold">Special Requests <span className="text-muted fw-normal">(optional)</span></label>
                      <textarea name="specialRequests" className="form-control" rows={3}
                        value={form.specialRequests} onChange={handleChange}
                        placeholder="Allergies, dietary needs, special occasion, seating preference..."></textarea>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary w-100 py-3" disabled={loading}
                    style={{ background: 'var(--color-primary)', border: 'none', fontSize: '1rem', fontWeight: 600 }}>
                    {loading ? <><span className="spinner-border spinner-border-sm me-2"></span>Booking...</> : <><i className="bi bi-calendar-check me-2"></i>Confirm Reservation</>}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Reservation
