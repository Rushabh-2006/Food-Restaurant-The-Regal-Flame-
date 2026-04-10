import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api'

const Profile = () => {
  const { user, login } = useAuth()
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const validate = () => {
    const errs = {}
    if (!form.name.trim() || form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters'
    if (form.phone && !/^[0-9]{10}$/.test(form.phone)) errs.phone = 'Enter a valid 10-digit phone number'
    return errs
  }

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
    setMessage('')
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    try {
      await api.put('/auth/profile', { name: form.name, phone: form.phone })
      setMessage('Profile updated successfully!')
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err.response?.data?.message || 'Update failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-6">
            <div className="card shadow-sm border-0 p-4 p-md-5">
              <div className="text-center mb-4">
                <div className="avatar-circle-xl mx-auto mb-3">{user?.name?.charAt(0).toUpperCase()}</div>
                <h4 style={{ fontFamily: 'Playfair Display' }}>{user?.name}</h4>
                <span className={`badge ${user?.role === 'admin' ? 'bg-warning text-dark' : 'bg-secondary'}`}>
                  {user?.role === 'admin' ? 'Administrator' : 'Member'}
                </span>
              </div>

              {message && (
                <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-danger'}`}>
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input type="text" name="name" className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                    value={form.name} onChange={handleChange} />
                  {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email Address</label>
                  <input type="email" className="form-control" value={user?.email} disabled style={{ background: '#f8f9fa' }} />
                  <small className="text-muted">Email cannot be changed</small>
                </div>
                <div className="mb-4">
                  <label className="form-label fw-semibold">Phone Number</label>
                  <input type="tel" name="phone" className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
                    value={form.phone} onChange={handleChange} placeholder="10-digit phone" />
                  {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                </div>
                <button type="submit" className="btn btn-primary w-100 py-3" disabled={loading}
                  style={{ background: 'var(--color-primary)', border: 'none', fontWeight: 600 }}>
                  {loading ? <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</> : 'Save Changes'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
