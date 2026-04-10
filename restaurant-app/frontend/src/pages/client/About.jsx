import React from 'react'
import { Link } from 'react-router-dom'

const About = () => (
  <>
    <div className="page-header">
      <div className="page-header-overlay"></div>
      <div className="container text-center page-header-content">
        <span className="section-tag">Our Story</span>
        <h1 className="page-header-title">About The Regal Flame</h1>
      </div>
    </div>

    <section className="section-padding">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <span className="section-tag">Since 2006</span>
            <h2 className="section-title mt-2">A Legacy of Flavor & Passion</h2>
            <p style={{ color: '#555', lineHeight: 1.9 }}>
              Founded in the heart of Gujarat, The Regal Flame began as a small family kitchen with a dream — to bring the rich, diverse flavors of India to one table. Over 15 years, we've grown into a destination for food lovers who seek not just a meal, but an experience.
            </p>
            <p style={{ color: '#555', lineHeight: 1.9 }}>
              Every dish at The Regal Flame is a love letter to our culinary heritage. Our master chefs source local, seasonal produce and blend traditional techniques with modern presentation to create food that feeds both the body and the soul.
            </p>
            <Link to="/reservation" className="btn btn-primary mt-3 px-5 py-3"
              style={{ background: 'var(--color-primary)', border: 'none', fontWeight: 600 }}>
              Book Your Table
            </Link>
          </div>
          <div className="col-lg-6">
            <div className="row g-3">
              {[
                { icon: 'bi-trophy-fill', title: '12 Awards Won', sub: 'Best Restaurant in Gujarat 2022, 2023' },
                { icon: 'bi-star-fill', title: '4.9 Star Rating', sub: 'Based on 5000+ reviews' },
                { icon: 'bi-people-fill', title: '50,000+ Guests', sub: 'Served with love since 1998' },
                { icon: 'bi-heart-fill', title: '100% Fresh', sub: 'Daily sourced ingredients' },
              ].map(({ icon, title, sub }) => (
                <div className="col-6" key={title}>
                  <div className="feature-card text-center p-4">
                    <i className={`bi ${icon}`} style={{ fontSize: '2rem', color: 'var(--color-primary)' }}></i>
                    <h6 className="mt-2 mb-1">{title}</h6>
                    <small className="text-muted">{sub}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section-padding" style={{ background: 'var(--color-cream)' }}>
      <div className="container">
        <div className="section-header text-center mb-5">
          <h2 className="section-title">Meet Our Team</h2>
          <p className="section-sub">The talented people behind every extraordinary plate</p>
        </div>
        <div className="row g-4 justify-content-center">
          {[
            { name: 'Chef Arjun Mehta', role: 'Head Chef', exp: '20 years experience' },
            { name: 'Chef Priya Shah', role: 'Pastry Chef', exp: '15 years experience' },
            { name: 'Chef Ravi Kumar', role: 'Sous Chef', exp: '12 years experience' },
          ].map(({ name, role, exp }) => (
            <div className="col-md-4" key={name}>
              <div className="feature-card text-center p-4">
                <div className="avatar-circle-xl mx-auto mb-3" style={{ background: 'var(--color-primary)' }}>
                  {name.charAt(5)}
                </div>
                <h5 style={{ fontFamily: 'Playfair Display' }}>{name}</h5>
                <p className="text-muted mb-1">{role}</p>
                <small style={{ color: 'var(--color-gold)' }}>{exp}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
)

export default About
