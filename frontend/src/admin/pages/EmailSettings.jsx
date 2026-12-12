import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import PasswordInput from '../components/PasswordInput.jsx'
import { MailIcon, KeyIcon, SendIcon, ShieldIcon, AlertIcon, CheckIcon } from '../components/Icons.jsx'
import '../styles/modal.css'
import '../styles/forms.css'
import '../styles/settings.css'

// Ready-made server details for each provider
const PROVIDERS = [
  { key: 'gmail', name: 'Gmail', note: 'Needs an App Password', host: 'smtp.gmail.com', port: 587, encryption: 'tls' },
  { key: 'hostinger', name: 'Hostinger Mail', note: 'Your business mailbox', host: 'smtp.hostinger.com', port: 465, encryption: 'ssl' },
]
const HELP = {
  gmail: 'Turn on 2-Step Verification in your Google account, then create an App Password (Google Account > Security > App passwords). Paste the 16-letter code below. Your normal Gmail password will not work.',
  hostinger: 'Use the full email address (like info@yourschool.com) as the username and the mailbox password. Host smtp.hostinger.com with port 465 (SSL) works for Hostinger mail.',
}

export default function EmailSettings() {
  const [f, setF] = useState(null)
  const [password, setPassword] = useState('') // typed new password (the saved one is never sent here)
  const [passwordSet, setPasswordSet] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [testTo, setTestTo] = useState('')
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState(null)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/email-settings.php').then((r) => {
      if (cancelled || r.provider === undefined) return
      const { password_set: set, ...rest } = r
      setF({ ...rest, provider: PROVIDERS.some((p) => p.key === rest.provider) ? rest.provider : 'gmail', host: rest.host || 'smtp.gmail.com', port: rest.port || 587, encryption: rest.encryption || 'tls' })
      setPasswordSet(set)
    })
    return () => { cancelled = true }
  }, [])

  function showToast(msg) {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  // Picking a provider fills in its server details
  function pickProvider(p) {
    setF({ ...f, provider: p.key, host: p.host, port: p.port, encryption: p.encryption })
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/email-settings.php', { ...f, password })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setPassword('')
    setPasswordSet(res.password_set)
    showToast('Email settings saved')
  }

  async function sendTest() {
    setTestResult(null)
    setTesting(true)
    const res = await post('/admin/email-test.php', { to: testTo })
    setTesting(false)
    setTestResult({ ok: !!res.success, text: res.message || 'Could not send' })
  }

  if (!f) return <div className="skeleton" style={{ height: 320 }} />

  const provider = f.provider

  return (
    <>
      <div className="page-head">
        <h1>Email Settings</h1>
        <p>Choose how the website sends emails, like password reset links.</p>
      </div>

      <form className="set-stack" onSubmit={save} autoComplete="off">
        <section className="set-card" style={{ '--i': 0 }}>
          <h2><MailIcon /> Mail provider</h2>
          <div className="tiles" role="radiogroup" aria-label="Mail provider">
            {PROVIDERS.map((p) => (
              <button type="button" key={p.key} role="radio" aria-checked={provider === p.key} className={`tile ${provider === p.key ? 'on' : ''}`} onClick={() => pickProvider(p)}>
                <b>{p.name}</b><small>{p.note}</small>
              </button>
            ))}
          </div>
          <p className="help">{HELP[provider]}</p>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <h2><KeyIcon /> Server and login</h2>
          <div className="row2">
            <div className="fld">
              <label htmlFor="e-host">SMTP host</label>
              <input id="e-host" value={f.host} onChange={set('host')} placeholder="smtp.example.com" autoComplete="off" required />
            </div>
            <div className="row2 tight">
              <div className="fld">
                <label htmlFor="e-port">Port</label>
                <input id="e-port" type="number" min="1" max="65535" value={f.port} onChange={set('port')} required />
              </div>
              <div className="fld">
                <label htmlFor="e-enc">Encryption</label>
                <select id="e-enc" value={f.encryption} onChange={set('encryption')}>
                  <option value="ssl">SSL (465)</option>
                  <option value="tls">TLS (587)</option>
                  <option value="none">None</option>
                </select>
              </div>
            </div>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="e-user">{provider === 'gmail' ? 'Gmail address' : 'Email (username)'}</label>
              <input id="e-user" value={f.username} onChange={set('username')} placeholder="you@example.com" autoComplete="off" required />
            </div>
            <PasswordInput
              id="e-pass"
              label={provider === 'gmail' ? 'Gmail App Password' : 'Password'}
              value={password}
              onChange={setPassword}
              autoComplete="new-password"
              required={false}
              placeholder={passwordSet ? 'Saved (hidden). Type to replace' : provider === 'gmail' ? 'xxxx xxxx xxxx xxxx' : '••••••••'}
            />
          </div>
          <p className="secure-note"><ShieldIcon /> {passwordSet ? 'A password is saved. ' : ''}The password is stored encrypted and is never shown again, not even to admins.</p>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <h2><SendIcon /> Sender</h2>
          <div className="row2">
            <div className="fld">
              <label htmlFor="e-from">From email</label>
              <input id="e-from" type="email" value={f.from_email} onChange={set('from_email')} placeholder="info@yourschool.com" required />
            </div>
            <div className="fld">
              <label htmlFor="e-name">From name</label>
              <input id="e-name" value={f.from_name} onChange={set('from_name')} placeholder="Shri Vidhyodhaya School" maxLength={80} />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="e-notify">Send enquiries to <span className="opt">(the school inbox that receives every enquiry)</span></label>
            <input id="e-notify" type="email" value={f.notify_to || ''} onChange={set('notify_to')} placeholder="admissions@yourschool.com" />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 3 }}>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}>{saving ? 'Saving...' : 'Save settings'}</button>
          </div>
        </section>
      </form>

      <section className="set-card test-card" style={{ '--i': 4 }}>
        <h2><SendIcon /> Send a test email</h2>
        <p className="sub">Save first, then send a test to check everything works.</p>
        <div className="test-row">
          <input type="email" value={testTo} onChange={(e) => setTestTo(e.target.value)} placeholder="Send the test to..." aria-label="Send test email to" autoComplete="off" />
          <button type="button" className="btn-sm primary" onClick={sendTest} disabled={testing || !testTo}>{testing ? 'Sending...' : 'Send test'}</button>
        </div>
        {testResult && (
          <p className={testResult.ok ? 'form-ok' : 'form-err'} role="status">
            {testResult.ok ? <CheckIcon /> : <AlertIcon />} {testResult.text}
          </p>
        )}
      </section>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
