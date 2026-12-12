import { useEffect, useState } from 'react'
import { post } from '../../services/api.js'
import PasswordInput from './PasswordInput.jsx'
import { CloseIcon, LockIcon, AlertIcon, CheckIcon } from './Icons.jsx'
import '../styles/modal.css'

// Pop-up for the logged-in admin to change their own password
export default function ChangePassword({ onClose }) {
  const [current, setCurrent] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const [shake, setShake] = useState(false)

  // Typed text is protected: Esc and outside clicks do not close a started form
  const dirty = !done && Boolean(current || password || confirm)
  function tryClose() {
    if (!dirty) return onClose()
    setShake(true)
    setTimeout(() => setShake(false), 400)
  }

  // Escape tries to close the pop-up
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && tryClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (password !== confirm) return setError('New passwords do not match')
    setBusy(true)
    const res = await post('/auth/change-password.php', { current, password })
    setBusy(false)
    if (res.success) setDone(true)
    else setError(res.message || 'Could not change password')
  }

  return (
    <div className="mdl-bg" onClick={tryClose}>
      <div className={`mdl ${shake ? 'shake' : ''}`} role="dialog" aria-modal="true" aria-label="Change password" onClick={(e) => e.stopPropagation()}>
        <div className="mdl-head">
          <span className="mdl-ico"><LockIcon /></span>
          <h3>Change password</h3>
          <button className="icon-btn" onClick={onClose} aria-label="Close"><CloseIcon /></button>
        </div>

        {done ? (
          <div className="mdl-body mdl-done">
            <span className="mdl-ok"><CheckIcon /></span>
            <h4>Password changed</h4>
            <p>Use your new password the next time you log in.</p>
            <button className="btn-sm primary" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <div className="mdl-body">
              <PasswordInput id="cp-current" label="Current password" value={current} onChange={setCurrent} autoComplete="current-password" />
              <PasswordInput id="cp-new" label="New password" value={password} onChange={setPassword} autoComplete="new-password" />
              <PasswordInput id="cp-confirm" label="Confirm new password" value={confirm} onChange={setConfirm} autoComplete="new-password" />
              <p className="mdl-hint">8+ characters with upper case, lower case and a number.</p>
              {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
            </div>
            <div className="mdl-foot">
              <button type="button" className="btn-sm" onClick={onClose}>Cancel</button>
              <button type="submit" className="btn-sm primary" disabled={busy}>{busy ? 'Saving...' : 'Change password'}</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
