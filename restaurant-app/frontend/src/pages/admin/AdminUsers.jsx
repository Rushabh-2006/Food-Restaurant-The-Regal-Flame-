import React, { useState, useEffect } from 'react'
import api from '../../services/api'

const AdminUsers = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(null)
  const [message, setMessage] = useState({ text: '', type: '' })

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users')
      setUsers(res.data.users)
    } catch { } finally { setLoading(false) }
  }

  useEffect(() => { fetchUsers() }, [])

  const showMsg = (text, type = 'success') => {
    setMessage({ text, type })
    setTimeout(() => setMessage({ text: '', type: '' }), 3000)
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"? This cannot be undone.`)) return
    setDeleting(id)
    try {
      await api.delete(`/admin/users/${id}`)
      showMsg('User deleted successfully.')
      fetchUsers()
    } catch (err) {
      showMsg(err.response?.data?.message || 'Failed to delete user.', 'danger')
    } finally { setDeleting(null) }
  }

  if (loading) return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
      <div className="spinner-border text-danger"></div>
    </div>
  )

  return (
    <div>
      <div className="admin-page-header">
        <h3 className="admin-page-title">Users</h3>
        <p className="admin-page-sub">Manage all registered users ({users.length} total)</p>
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
                <th>User</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Joined</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-4 text-muted">No users found.</td></tr>
              ) : users.map(u => (
                <tr key={u._id}>
                  <td>
                    <div className="d-flex align-items-center gap-3">
                      <div className="avatar-circle" style={{ width: '40px', height: '40px', fontSize: '1rem', background: u.role === 'admin' ? 'var(--color-gold)' : 'var(--color-primary)', color: '#fff' }}>
                        {u.name?.charAt(0).toUpperCase()}
                      </div>
                      <div className="fw-semibold">{u.name}</div>
                    </div>
                  </td>
                  <td>{u.email}</td>
                  <td>{u.phone || <span className="text-muted">—</span>}</td>
                  <td>
                    <span className={`badge ${u.role === 'admin' ? 'bg-warning text-dark' : 'bg-primary'}`}>
                      {u.role === 'admin' ? '👑 Admin' : '👤 User'}
                    </span>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                  <td className="text-center">
                    {u.role !== 'admin' ? (
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(u._id, u.name)}
                        disabled={deleting === u._id}>
                        {deleting === u._id ? <span className="spinner-border spinner-border-sm"></span> : <i className="bi bi-trash"></i>}
                      </button>
                    ) : (
                      <span className="text-muted small">Protected</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default AdminUsers
