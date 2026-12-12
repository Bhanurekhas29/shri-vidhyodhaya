import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import PasswordInput from '../components/PasswordInput.jsx'
import { UserIcon, AlertIcon } from '../components/Icons.jsx'
import { api, post } from '../../services/api.js'

// Admin login: username or email + password
export default function Login() {
  const navigate = useNavigate()
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [errorId, setErrorId] = useState(0) // restarts the shake animation
  const [loading, setLoading] = useState(false)

  // Already logged in? Go straight to the dashboard
  useEffect(() => {
    api('/auth/check.php').then((r) => r.loggedIn && navigate('/admin/dashboard', { replace: true }))
  }, [navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const res = await post('/auth/login.php', { login, password })
    setLoading(false)
    if (res.success) navigate('/admin/dashboard')
    else { setError(res.message || 'Login failed'); setErrorId((n) => n + 1) }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to manage your school website.">
      <form onSubmit={handleSubmit} noValidate>
        {/* key restarts the shake animation on each new error */}
        {error && (
          <div className="auth-msg error" role="alert" key={errorId}>
            <AlertIcon /> <span>{error}</span>
          </div>
        )}

        <div className="auth-field">
          <label htmlFor="login">Username or email</label>
          <div className="auth-input">
            <span className="auth-input-icon"><UserIcon /></span>
            <input
              id="login"
              type="text"
              value={login}
              onChange={(e) => setLogin(e.target.value)}
              autoComplete="username"
              placeholder="admin"
              required
            />
          </div>
        </div>

        <PasswordInput id="password" label="Password" value={password} onChange={setPassword} autoComplete="current-password" />

        <div className="auth-row">
          <Link to="/admin/forgot-password" className="auth-link">Forgot password?</Link>
        </div>

        <button className="btn auth-btn" disabled={loading || !login || !password}>
          {loading && <span className="spinner" />}
          {loading ? 'Logging in...' : 'Log in'}
        </button>
      </form>
    </AuthLayout>
  )
}
