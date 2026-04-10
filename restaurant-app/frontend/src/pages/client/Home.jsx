import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

const Home = () => {
  const [featuredItems, setFeaturedItems] = useState([])

  useEffect(() => {
    api.get('/menu').then(res => {
      setFeaturedItems(res.data.items.slice(0, 3))
    }).catch(() => {})
  }, [])

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content text-center">
          <p className="hero-tagline">Since 2006 · Fine Dining</p>
          <h1 className="hero-title">
            A Culinary Journey<br />
            <em>Like No Other</em>
          </h1>
          <p className="hero-subtitle">
            Indulge in the finest flavors, crafted by master chefs with hand-picked ingredients<br className="d-none d-md-block" />
            and time-honored recipes from across India.
          </p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <Link to="/reservation" className="btn btn-gold btn-lg px-5 py-3">
              <i className="bi bi-calendar-check me-2"></i>Reserve a Table
            </Link>
            <Link to="/menu" className="btn btn-outline-light btn-lg px-5 py-3">
              Explore Menu
            </Link>
          </div>
        </div>
        <div className="hero-scroll">
          <i className="bi bi-chevron-double-down"></i>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ background: 'var(--color-dark)', padding: '1.5rem 0' }}>
        <div className="container">
          <div className="row text-center g-3">
            {[
              { icon: 'bi-award', value: '15+', label: 'Years of Excellence' },
              { icon: 'bi-people', value: '50K+', label: 'Happy Guests' },
              { icon: 'bi-journal-text', value: '80+', label: 'Signature Dishes' },
              { icon: 'bi-star-fill', value: '4.9', label: 'Average Rating' },
            ].map(({ icon, value, label }) => (
              <div className="col-6 col-md-3" key={label}>
                <i className={`bi ${icon}`} style={{ color: 'var(--color-gold)', fontSize: '1.5rem' }}></i>
                <div style={{ fontFamily: 'Playfair Display', fontSize: '1.8rem', fontWeight: 700, color: '#fff' }}>{value}</div>
                <div style={{ color: '#aaa', fontSize: '0.85rem' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      {featuredItems.length > 0 && (
        <section className="section-padding">
          <div className="container">
            <div className="section-header text-center mb-5">
              <span className="section-tag">Our Specialties</span>
              <h2 className="section-title">Featured Dishes</h2>
              <p className="section-sub">Handpicked favorites our guests keep coming back for</p>
            </div>
            <div className="row g-4">
              {featuredItems.map(item => (
                <div className="col-md-4" key={item._id}>
                  <div className="menu-card h-100">
                    <div className="menu-card-img-wrapper">
                      <img
                        src={item.image || 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400'}
                        alt={item.name}
                        className="menu-card-img"
                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400' }}
                      />
                      {item.isVegetarian && (
                        <span className="veg-badge"><i className="bi bi-circle-fill"></i></span>
                      )}
                    </div>
                    <div className="menu-card-body">
                      <span className="menu-category-badge">{item.category}</span>
                      <h5 className="menu-card-title">{item.name}</h5>
                      <p className="menu-card-desc">{item.description}</p>
                      <div className="menu-card-footer">
                        <span className="menu-price">₹{item.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-5">
              <Link to="/menu" className="btn btn-outline-danger btn-lg px-5">
                View Full Menu <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="section-padding" style={{ background: 'var(--color-cream)' }}>
        <div className="container">
          <div className="section-header text-center mb-5">
            <span className="section-tag">Why The Regal Flame</span>
            <h2 className="section-title">The Finest Experience</h2>
          </div>
          <div className="row g-4">
            {[
              { icon: 'bi-flower1', title: 'Farm Fresh Ingredients', desc: 'We source seasonal, locally grown produce daily for maximum freshness and flavor.' },
              { icon: 'bi-person-check', title: 'Master Chefs', desc: 'Our team of award-winning chefs bring decades of culinary expertise to every dish.' },
              { icon: 'bi-house-heart', title: 'Elegant Ambiance', desc: 'Thoughtfully designed spaces for romantic dinners, family gatherings, and celebrations.' },
              { icon: 'bi-headset', title: 'Impeccable Service', desc: 'Every guest receives personalized attention from our trained hospitality staff.' },
            ].map(({ icon, title, desc }) => (
              <div className="col-md-6 col-lg-3" key={title}>
                <div className="feature-card text-center">
                  <div className="feature-icon-wrapper">
                    <i className={`bi ${icon}`}></i>
                  </div>
                  <h5 className="feature-title">{title}</h5>
                  <p className="feature-desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-section text-center">
        <div className="cta-overlay"></div>
        <div className="container cta-content">
          <h2 style={{ fontFamily: 'Playfair Display', fontSize: '2.5rem', color: '#fff', marginBottom: '1rem' }}>
            Ready for an Unforgettable Evening?
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '1.1rem', marginBottom: '2rem' }}>
            Book your table today and let us create a dining experience you'll cherish forever.
          </p>
          <Link to="/reservation" className="btn btn-gold btn-lg px-5 py-3">
            <i className="bi bi-calendar-check me-2"></i>Reserve Now
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
