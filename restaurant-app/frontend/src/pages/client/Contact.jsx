import React, { useState } from 'react'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Valid email is required'
    if (!form.subject.trim()) errs.subject = 'Subject is required'
    if (!form.message.trim() || form.message.length < 10) errs.message = 'Message must be at least 10 characters'
    return errs
  }

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setErrors({ ...errors, [e.target.name]: '' })
  }

  const handleSubmit = e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSubmitted(true)
  }

  return (
    <>
      <div className="page-header" style={{ minHeight: '250px' }}>
        <div className="page-header-overlay"></div>
        <div className="container text-center page-header-content">
          <span className="section-tag">Get In Touch</span>
          <h1 className="page-header-title">Contact Us</h1>
        </div>
      </div>

      <section className="section-padding">
        <div className="container">
          <div className="row g-5">
            <div className="col-lg-5">
              <h3 style={{ fontFamily: 'Playfair Display' }}>We'd Love to Hear From You</h3>
              <p className="text-muted mb-4">Have a question, special request, or want to plan a private event? Reach out to us anytime.</p>
              {[
                { icon: 'bi-geo-alt-fill', title: 'Address', val: 'Mavdi Main Road, Rajkot, Gujarat 360001, India' },
                { icon: 'bi-telephone-fill', title: 'Phone', val: '+91 98765 43210' },
                { icon: 'bi-envelope-fill', title: 'Email', val: 'info@theregalflame.com' },
                { icon: 'bi-clock-fill', title: 'Hours', val: 'Mon–Fri: 11am–10pm | Sat–Sun: 10am–11pm' },
              ].map(({ icon, title, val }) => (
                <div className="d-flex gap-3 mb-4" key={title}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--color-cream)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <i className={`bi ${icon}`} style={{ color: 'var(--color-primary)' }}></i>
                  </div>
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.85rem', color: '#999' }}>{title}</strong>
                    <span style={{ color: '#333' }}>{val}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="col-lg-7">
              {submitted ? (
                <div className="text-center py-5">
                  <i className="bi bi-envelope-check-fill" style={{ fontSize: '4rem', color: '#28a745' }}></i>
                  <h4 className="mt-3">Message Sent!</h4>
                  <p className="text-muted">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                  <button className="btn btn-outline-secondary mt-2" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <div className="card border-0 shadow-sm p-4">
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Your Name *</label>
                        <input type="text" name="name" className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                          value={form.name} onChange={handleChange} placeholder="Enter your Name" />
                        {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Email Address *</label>
                        <input type="email" name="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                          value={form.email} onChange={handleChange} placeholder="Enter your Email" />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-semibold">Subject *</label>
                        <input type="text" name="subject" className={`form-control ${errors.subject ? 'is-invalid' : ''}`}
                          value={form.subject} onChange={handleChange} placeholder="How can we help?" />
                        {errors.subject && <div className="invalid-feedback">{errors.subject}</div>}
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-semibold">Message *</label>
                        <textarea name="message" rows={5} className={`form-control ${errors.message ? 'is-invalid' : ''}`}
                          value={form.message} onChange={handleChange} placeholder="Write your message here..."></textarea>
                        {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn btn-primary w-100 py-3"
                          style={{ background: 'var(--color-primary)', border: 'none', fontWeight: 600 }}>
                          <i className="bi bi-send me-2"></i>Send Message
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact
