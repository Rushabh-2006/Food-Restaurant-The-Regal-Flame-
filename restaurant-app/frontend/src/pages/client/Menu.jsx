import React, { useState, useEffect } from 'react'
import api from '../../services/api'

const CATEGORIES = ['All Items', 'Gujarati', 'Punjabi', 'Mexican', 'Thai', 'Italian', 'Chinese', 'South Indian', 'Beverages', 'Desserts']

const Menu = () => {
  const [items, setItems] = useState([])
  const [filtered, setFiltered] = useState([])
  const [activeCategory, setActiveCategory] = useState('All Items')
  const [loading, setLoading] = useState(true)
  const [vegOnly, setVegOnly] = useState(false)

  useEffect(() => {
    api.get('/menu').then(res => {
      setItems(res.data.items)
      setFiltered(res.data.items)
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    let result = items
    if (activeCategory !== 'All Items') result = result.filter(i => i.category === activeCategory)
    if (vegOnly) result = result.filter(i => i.isVegetarian)
    setFiltered(result)
  }, [activeCategory, vegOnly, items])

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
      <div className="spinner-border text-danger" role="status"></div>
    </div>
  )

  return (
    <>
      {/* Page Header */}
      <div className="page-header">
        <div className="page-header-overlay"></div>
        <div className="container text-center page-header-content">
          <span className="section-tag">Our Offerings</span>
          <h1 className="page-header-title">Our Menu</h1>
          <p style={{ color: 'rgba(255,255,255,0.8)' }}>Carefully crafted dishes made from the freshest ingredients</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container">
          {/* Filter Bar */}
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-5">
            <div className="d-flex flex-wrap gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  className={`btn btn-sm category-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="form-check form-switch d-flex align-items-center gap-2 mb-0">
              <input
                className="form-check-input"
                type="checkbox"
                id="vegSwitch"
                checked={vegOnly}
                onChange={e => setVegOnly(e.target.checked)}
                style={{ width: '2.5rem', height: '1.25rem', cursor: 'pointer' }}
              />
              <label className="form-check-label fw-semibold text-success" htmlFor="vegSwitch">
                <i className="bi bi-circle-fill me-1" style={{ fontSize: '0.6rem' }}></i>Veg Only
              </label>
            </div>
          </div>

          {/* Menu Items Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-search" style={{ fontSize: '3rem', color: '#ccc' }}></i>
              <p className="mt-3 text-muted">No items found for this filter.</p>
            </div>
          ) : (
            <div className="row g-4">
              {filtered.map(item => (
                <div className="col-sm-6 col-lg-4" key={item._id}>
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
                      {!item.isAvailable && (
                        <span className="unavailable-overlay">Unavailable</span>
                      )}
                    </div>
                    <div className="menu-card-body">
                      <span className="menu-category-badge">{item.category}</span>
                      <h5 className="menu-card-title">{item.name}</h5>
                      <p className="menu-card-desc">{item.description}</p>
                      <div className="menu-card-footer">
                        <span className="menu-price">₹{item.price}</span>
                        <span className={`badge ${item.isAvailable ? 'bg-success' : 'bg-secondary'}`} style={{ fontSize: '0.7rem' }}>
                          {item.isAvailable ? 'Available' : 'Sold Out'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default Menu
