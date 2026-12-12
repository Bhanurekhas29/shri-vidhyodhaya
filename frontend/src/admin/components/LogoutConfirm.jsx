import { useEffect, useState } from 'react'
import { LogoutIcon } from './Icons.jsx'
import '../styles/modal.css'

// Asks "Log out?" before ending the session
export default function LogoutConfirm({ onConfirm, onClose }) {
  const [busy, setBusy] = useState(false)

  // Escape closes the pop-up (nothing is typed here, so it is safe)
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && !busy && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose, busy])

  async function confirm() {
    setBusy(true)
    await onConfirm()
  }

  return (
    <div className="mdl-bg" onClick={() => !busy && onClose()}>
      <div className="mdl confirm" role="alertdialog" aria-modal="true" aria-label="Log out" onClick={(e) => e.stopPropagation()}>
        <div className="mdl-body logout-body">
          <span className="mdl-ico logout-ico"><LogoutIcon /></span>
          <h3>Log out?</h3>
          <p>You will need to log in again to use the admin panel.</p>
        </div>
        <div className="mdl-foot">
          <button className="btn-sm" onClick={onClose} disabled={busy} autoFocus>Stay logged in</button>
          <button className="btn-sm primary" onClick={confirm} disabled={busy}>{busy ? 'Logging out...' : 'Log out'}</button>
        </div>
      </div>
    </div>
  )
}
