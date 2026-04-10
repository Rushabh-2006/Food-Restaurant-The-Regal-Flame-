import React, { useState, useEffect } from 'react'
import api from '../../services/api'

const CATEGORIES = ['Gujarati', 'Punjabi', 'Mexican', 'Thai', 'Italian', 'Chinese', 'South Indian', 'Beverages', 'Desserts']

const emptyForm = { name: '', description: '', price: '', category: 'Gujarati', image: '', isVegetarian: true, isAvailable: true }

const AdminMenu = () => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState({ text: '', type: '' })
  const [deleteId, setDeleteId] = useState(null)

  const fetchItems = async () => {
    try {
      const res = await api.get('/menu')
      setItems(res.data.items)
    } catch { } finally { setLoading(false) }
  }

  useEffect(() => { fetchItems() }, [])

  const showMsg = (text, type = 'success') => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: '', type: '' }), 3000)
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim()) errs.name = 'Name is required'
    if (!form.description.trim()) errs.description = 'Description is required'
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0) errs.price = 'Valid price is required'
    if (!form.category) errs.category = 'Category is required'
    return errs
  }

  const openAdd = () => {
    setEditing(null)
    setForm(emptyForm)
    setErrors({})
    setShowModal(true)
  }

  const openEdit = (item) => {
    setEditing(item._id)
    setForm({ name: item.name, description: item.description, price: item.price, category: item.category, image: item.image || '', isVegetarian: item.isVegetarian, isAvailable: item.isAvailable })
    setErrors({})
    setShowModal(true)
  }

  const handleChange = e => {
    const { name, value, type, checked } = e.target
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value })
    setErrors({ ...errors, [name]: '' })
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setSaving(true)
    try {
      const payload = { ...form, price: Number(form.price) }
      if (editing) {
        await api.put(`/menu/${editing}`, payload)
        showMsg('Menu item updated successfully!')
      } else {
        await api.post('/menu', payload)
        showMsg('Menu item added successfully!')
      }
      setShowModal(false)
      fetchItems()
    } catch (err) {
      showMsg(err.response?.data?.message || 'Failed to save item.', 'danger')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    setDeleteId(id)
    try {
      await api.delete(`/menu/${id}`)
      showMsg('Item deleted successfully.')
      fetchItems()
    } catch {
      showMsg('Failed to delete item.', 'danger')
    } finally {
      setDeleteId(null)
    }
  }

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
      <div className="spinner-border text-danger"></div>
    </div>
  )

  return (
    <div>
      <div className="admin-page-header d-flex justify-content-between align-items-start flex-wrap gap-3">
        <div>
          <h3 className="admin-page-title">Menu Management</h3>
          <p className="admin-page-sub">Add, edit, or remove menu items</p>
        </div>
        <button className="btn px-4 py-2" onClick={openAdd}
          style={{ background: 'var(--color-primary)', color: '#fff', borderRadius: '6px', fontWeight: 600 }}>
          <i className="bi bi-plus-lg me-2"></i>Add Item
        </button>
      </div>

      {message.text && (
        <div className={`alert alert-${message.type} d-flex align-items-center gap-2`}>
          <i className={`bi ${message.type === 'success' ? 'bi-check-circle' : 'bi-exclamation-circle'}`}></i>
          {message.text}
        </div>
      )}

      <div className="admin-card">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead style={{ background: '#f8f9fa' }}>
              <tr>
                <th>Item</th>
                <th>Category</th>
                <th>Price</th>
                <th>Type</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-4 text-muted">No menu items found. Add your first item!</td></tr>
              ) : items.map(item => (
                <tr key={item._id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <img src={item.image || 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=80'} alt={item.name}
                        style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }}
                        onError={e => { e.target.src = 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=80' }} />
                      <div>
                        <div className="fw-semibold">{item.name}</div>
                        <small className="text-muted" style={{ maxWidth: '180px', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.description}</small>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge bg-light text-dark border">{item.category}</span></td>
                  <td className="fw-semibold">₹{item.price}</td>
                  <td>
                    <span className={`badge ${item.isVegetarian ? 'bg-success' : 'bg-danger'}`} style={{ fontSize: '0.7rem' }}>
                      {item.isVegetarian ? '🟢 Veg' : '🔴 Non-Veg'}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${item.isAvailable ? 'bg-success' : 'bg-secondary'}`}>
                      {item.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                  </td>
                  <td className="text-center">
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => openEdit(item)}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item._id)} disabled={deleteId === item._id}>
                      {deleteId === item._id ? <span className="spinner-border spinner-border-sm"></span> : <i className="bi bi-trash"></i>}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-backdrop-custom">
          <div className="modal-card">
            <div className="modal-card-header">
              <h5 className="mb-0">{editing ? 'Edit Menu Item' : 'Add New Menu Item'}</h5>
              <button className="btn-close" onClick={() => setShowModal(false)}></button>
            </div>
            <div className="modal-card-body">
              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label fw-semibold">Item Name *</label>
                    <input type="text" name="name" className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      value={form.name} onChange={handleChange} placeholder="e.g. Paneer Tikka" />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Description *</label>
                    <textarea name="description" rows={2} className={`form-control ${errors.description ? 'is-invalid' : ''}`}
                      value={form.description} onChange={handleChange} placeholder="Brief description of the dish"></textarea>
                    {errors.description && <div className="invalid-feedback">{errors.description}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Price (₹) *</label>
                    <input type="number" name="price" className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                      value={form.price} onChange={handleChange} placeholder="e.g. 280" min="1" />
                    {errors.price && <div className="invalid-feedback">{errors.price}</div>}
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Category *</label>
                    <select name="category" className={`form-select ${errors.category ? 'is-invalid' : ''}`}
                      value={form.category} onChange={handleChange}>
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    {errors.category && <div className="invalid-feedback">{errors.category}</div>}
                  </div>
                  <div className="col-12">
                    <label className="form-label fw-semibold">Image URL</label>
                    <input type="text" name="image" className="form-control"
                      value={form.image} onChange={handleChange} placeholder="https://..." />
                  </div>
                  <div className="col-6">
                    <div className="form-check form-switch">
                      <input className="form-check-input" type="checkbox" name="isVegetarian" id="isVeg"
                        checked={form.isVegetarian} onChange={handleChange} />
                      <label className="form-check-label" htmlFor="isVeg">Vegetarian</label>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="form-check form-switch">
                      <input className="form-check-input" type="checkbox" name="isAvailable" id="isAvail"
                        checked={form.isAvailable} onChange={handleChange} />
                      <label className="form-check-label" htmlFor="isAvail">Available</label>
                    </div>
                  </div>
                </div>
                <div className="d-flex gap-3 mt-4">
                  <button type="submit" className="btn flex-fill py-2" disabled={saving}
                    style={{ background: 'var(--color-primary)', color: '#fff', fontWeight: 600 }}>
                    {saving ? <><span className="spinner-border spinner-border-sm me-2"></span>Saving...</> : (editing ? 'Update Item' : 'Add Item')}
                  </button>
                  <button type="button" className="btn btn-outline-secondary flex-fill py-2" onClick={() => setShowModal(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminMenu
