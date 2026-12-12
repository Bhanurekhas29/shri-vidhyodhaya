import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout.jsx'
import PasswordInput from '../components/PasswordInput.jsx'
import { AlertIcon, CheckIcon } from '../components/Icons.jsx'
import { post } from '../../services/api.js'

// Set a new password using the link from the email
export default function ResetPassword() {
  const [params] = useSearchParams()
  const token = params.get('token') || ''
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [errorId, setErrorId] = useState(0) // restarts the shake animation
  const [done, setDone] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (password !== confirm) { setErrorId((n) => n + 1); return setError('Passwords do not match') }
    setLoading(true)
    const res = await post('/auth/reset-password.php', { token, password })
    setLoading(false)
    if (res.success) setDone(res.message)
    else { setError(res.message || 'Something went wrong'); setErrorId((n) => n + 1) }
  }

  return (
    <AuthLayout title="Set new password" subtitle="Choose a strong password for your account.">
      {done ? (
        <>
          <div className="auth-msg success" role="status">
            <CheckIcon /> <span>{done}</span>
          </div>
          <Link to="/admin/login" className="btn auth-btn" style={{ textDecoration: 'none' }}>Go to login</Link>
        </>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {(error || !token) && (
            <div className="auth-msg error" role="alert" key={errorId}>
              <AlertIcon /> <span>{error || 'This reset link is not valid'}</span>
            </div>
          )}

          <PasswordInput id="new-password" label="New password" value={password} onChange={setPassword} autoComplete="new-password" />
          <PasswordInput id="confirm-password" label="Confirm password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
          <p className="auth-hint">Use 8+ characters with upper case, lower case and a number.</p>

          <button className="btn auth-btn" disabled={loading || !token || !password || !confirm}>
            {loading && <span className="spinner" />}
            {loading ? 'Saving...' : 'Change password'}
          </button>

          <Link to="/admin/login" className="auth-link auth-back">Back to login</Link>
        </form>
      )}
    </AuthLayout>
  )
}
