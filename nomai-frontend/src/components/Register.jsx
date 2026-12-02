import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authService } from '../services/auth.service.js'

function Register({ onSwitch }) {
  const [form, setForm] = useState({
    email: '',
    password: '',
    full_name: '',
    role: 'freelancer',
    status: 'active'
  })
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      await authService.register({
        email: form.email,
        password: form.password,
        full_name: form.full_name,
        role: form.role,
        status: form.status
      })
      // redirect to login after successful registration
      navigate('/login')
    } catch (err) {
      setError(err?.response?.data?.message || 'No se pudo crear la cuenta.')
    } finally {
      setSubmitting(false)
    }
  }

  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      background: '#15121b'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '460px',
        padding: '28px',
        borderRadius: '16px',
        background: 'rgba(31, 27, 45, 0.86)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(210, 187, 255, 0.14)',
        boxShadow: '0 0 0 1px rgba(210, 187, 255, 0.06), 0 0 24px rgba(124, 58, 237, 0.18)'
      }}>
        <div style={{ marginBottom: '20px', textAlign: 'center' }}>
          <h1 style={{ margin: '0 0 8px 0', fontSize: '28px', fontWeight: '700', color: '#d2bbff' }}>
            nomAI
          </h1>
          <p style={{ margin: 0, fontSize: '12px', fontWeight: '600', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#4cd7f6' }}>
            Crea tu cuenta
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '12px' }}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            name="password"
            type="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <input
            name="full_name"
            placeholder="Nombre completo"
            value={form.full_name}
            onChange={handleChange}
            required
            style={inputStyle}
          />
          <div style={{ display: 'flex', gap: '8px' }}>
            <select name="role" value={form.role} onChange={handleChange} style={inputStyle}>
              <option value="freelancer">freelancer</option>
              <option value="recruiter">recruiter</option>
              <option value="admin">admin</option>
            </select>
            <select name="status" value={form.status} onChange={handleChange} style={inputStyle}>
              <option value="active">active</option>
              <option value="suspended">suspended</option>
              <option value="pending_verification">pending_verification</option>
            </select>
          </div>

          {error && (
            <div style={{ color: '#fca5a5', fontSize: '14px' }}>{error}</div>
          )}

          <button
            type="submit"
            disabled={submitting}
            style={{
              ...buttonStyle,
              opacity: submitting ? 0.7 : 1,
              cursor: submitting ? 'not-allowed' : 'pointer'
            }}
          >
            {submitting ? 'Creando cuenta...' : 'Crear cuenta'}
          </button>
        </form>

        <p style={{ marginTop: '16px', fontSize: '14px', color: '#958da1', textAlign: 'center' }}>
          ¿Ya tienes cuenta?{' '}
          <button
            type="button"
            onClick={onSwitch}
            style={{
              background: 'none',
              border: 'none',
              color: '#d2bbff',
              cursor: 'pointer',
              padding: 0,
              font: 'inherit'
            }}
          >
            Iniciar sesión
          </button>
        </p>
      </div>
    </div>
  )
}

const inputStyle = {
  padding: '12px 14px',
  borderRadius: '10px',
  border: '1px solid rgba(210, 187, 255, 0.3)',
  background: 'rgba(100, 100, 120, 0.2)',
  color: '#e8dfee',
  fontSize: '14px',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box'
}

const buttonStyle = {
  padding: '12px 16px',
  borderRadius: '10px',
  border: 'none',
  background: 'rgba(124, 58, 237, 0.85)',
  color: '#ede0ff',
  fontSize: '14px',
  fontWeight: '600',
  cursor: 'pointer'
}

export default Register
