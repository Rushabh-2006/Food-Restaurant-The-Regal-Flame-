import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer style={{ background: 'var(--color-dark)', borderTop: '2px solid var(--color-gold)' }}>
      <div className="container py-5">
        <div className="row g-4">
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <i className="bi bi-cup-hot-fill" style={{ color: 'var(--color-gold)', fontSize: '1.4rem' }}></i>
              <span style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: '1.4rem', color: 'var(--color-cream)' }}>The Regal Flame</span>
            </div>
            <p style={{ color: '#aaa', lineHeight: 1.8 }}>
              Experience the finest dining with authentic flavors, crafted with passion and tradition since 2006.
            </p>
            <div className="d-flex gap-3 mt-3">
              {['facebook', 'instagram', 'twitter', 'youtube'].map(icon => (
                <a key={icon} href="#" className="social-icon">
                  <i className={`bi bi-${icon}`}></i>
                </a>
              ))}
            </div>
          </div>

          <div className="col-lg-2 col-md-4">
            <h6 className="footer-heading">Quick Links</h6>
            <ul className="list-unstyled footer-links">
              {[['/', 'Home'], ['/menu', 'Menu'], ['/about', 'About Us'], ['/contact', 'Contact'], ['/reservation', 'Book Table']].map(([path, label]) => (
                <li key={path}><Link to={path}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-4">
            <h6 className="footer-heading">Opening Hours</h6>
            <ul className="list-unstyled" style={{ color: '#aaa' }}>
              <li className="d-flex justify-content-between mb-2"><span>Mon - Fri</span><span style={{ color: 'var(--color-gold)' }}>11:00 – 22:00</span></li>
              <li className="d-flex justify-content-between mb-2"><span>Saturday</span><span style={{ color: 'var(--color-gold)' }}>10:00 – 23:00</span></li>
              <li className="d-flex justify-content-between mb-2"><span>Sunday</span><span style={{ color: 'var(--color-gold)' }}>10:00 – 21:00</span></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-4">
            <h6 className="footer-heading">Contact</h6>
            <ul className="list-unstyled" style={{ color: '#aaa' }}>
              <li className="mb-2"><i className="bi bi-geo-alt me-2" style={{ color: 'var(--color-gold)' }}></i>Mavdi Main Road, Gujarat, India</li>
              <li className="mb-2"><i className="bi bi-telephone me-2" style={{ color: 'var(--color-gold)' }}></i>+91 98765 43210</li>
              <li className="mb-2"><i className="bi bi-envelope me-2" style={{ color: 'var(--color-gold)' }}></i>info@theregalflame.com</li>
            </ul>
          </div>
        </div>

        <hr style={{ borderColor: '#333', marginTop: '2rem' }} />
        <div className="text-center" style={{ color: '#666', fontSize: '0.9rem' }}>
          <p className="mb-0">© {new Date().getFullYear()} The Regal Flame Restaurant. All rights reserved. </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
