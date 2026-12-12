import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import { UserIcon, AlertIcon, CheckIcon } from '../components/Icons.jsx'
import { post } from '../../services/api.js'

// Ask for a reset link by username or email
export default function ForgotPassword() {
  const [login, setLogin] = useState('')
  const [error, setError] = useState('')
  const [errorId, setErrorId] = useState(0) // restarts the shake animation
  const [done, setDone] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    const res = await post('/auth/forgot-password.php', { login })
    setLoading(false)
    if (res.success) setDone(res.message)
    else { setError(res.message || 'Something went wrong'); setErrorId((n) => n + 1) }
  }

  return (
    <AuthLayout title="Forgot password?" subtitle="Enter your username or email and we will send a reset link.">
      <form onSubmit={handleSubmit} noValidate>
        {error && (
          <div className="auth-msg error" role="alert" key={errorId}>
            <AlertIcon /> <span>{error}</span>
          </div>
        )}
        {done && (
          <div className="auth-msg success" role="status">
            <CheckIcon /> <span>{done}</span>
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

        <button className="btn auth-btn" disabled={loading || !login}>
          {loading && <span className="spinner" />}
          {loading ? 'Sending...' : 'Send reset link'}
        </button>

        <Link to="/admin/login" className="auth-link auth-back">Back to login</Link>
      </form>
    </AuthLayout>
  )
}
