import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { PhoneIcon, MailIcon, AlertIcon, InfoIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'

function Switch({ label, on, onChange, sub }) {
  return (
    <label className="switch-row">
      <span>{label}<small>{sub ?? (on ? 'Visitors can see it now.' : 'Hidden from visitors.')}</small></span>
      <input type="checkbox" className="switch" checked={on} onChange={(e) => onChange(e.target.checked)} />
    </label>
  )
}

export default function FloatingButtons() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/floating.php').then((r) => { if (!cancelled && r.floating) setF(r.floating) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const on = (key) => (v) => setF({ ...f, [key]: v })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/floating.php', f)
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Floating buttons saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Floating Buttons</h1>
        <p>The WhatsApp, call and email buttons on the right side of every page. The phone number and email address come from <b>Header</b>.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Show the buttons" sub="Switch all three off, or hide one of them." />
          <Switch label="Show the floating buttons" on={f.enabled} onChange={on('enabled')} />
          <Switch label="WhatsApp button" on={f.wa_enabled} onChange={on('wa_enabled')} />
          <Switch label="Call button" on={f.call_enabled} onChange={on('call_enabled')} />
          <Switch label="Email button" on={f.mail_enabled} onChange={on('mail_enabled')} />
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={PhoneIcon} color="green" title="WhatsApp message" sub="The text that is already typed when a parent opens WhatsApp. They can change it before sending." />
          <div className="fld">
            <label htmlFor="fb-wa">Message</label>
            <textarea id="fb-wa" rows={3} value={f.wa_message} onChange={set('wa_message')} maxLength={400} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={MailIcon} color="purple" title="Email" sub="The subject and text that are already typed when a parent opens their email app." />
          <div className="fld">
            <label htmlFor="fb-ms">Subject</label>
            <input id="fb-ms" value={f.mail_subject} onChange={set('mail_subject')} maxLength={100} />
          </div>
          <div className="fld">
            <label htmlFor="fb-mb">Text</label>
            <textarea id="fb-mb" rows={8} value={f.mail_body} onChange={set('mail_body')} maxLength={800} />
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}>{saving ? 'Saving...' : 'Save floating buttons'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
