import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { CheckIcon, PhoneIcon, AlertIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'

export default function ThankYouPopupSettings() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/thanks.php').then((r) => { if (!cancelled && r.thanks) setF(r.thanks) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/thanks.php', f)
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Thank-you popup saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Thank-you Popup</h1>
        <p>The popup parents see after they send an enquiry on the Home or About Us form. Every enquiry gets its own reference number, like <b>{f.ref_prefix}-2026-0001</b>.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={CheckIcon} color="green" title="Message" sub="The text at the top of the popup." />
          <div className="fld">
            <label htmlFor="ty-p">Small label <span className="opt">(orange pill)</span></label>
            <input id="ty-p" value={f.pill} onChange={set('pill')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="ty-h">Heading</label>
            <input id="ty-h" value={f.heading} onChange={set('heading')} maxLength={80} />
          </div>
          <div className="fld">
            <label htmlFor="ty-t">Message</label>
            <textarea id="ty-t" rows={4} value={f.text} onChange={set('text')} maxLength={320} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={PhoneIcon} color="blue" title="Reference and contact" sub="The grey box in the middle of the popup." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="ty-rl">Reference label</label>
              <input id="ty-rl" value={f.ref_label} onChange={set('ref_label')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ty-rp">Reference starts with <span className="opt">(2 to 8 letters or numbers)</span></label>
              <input id="ty-rp" value={f.ref_prefix} onChange={(e) => setF({ ...f, ref_prefix: e.target.value.toUpperCase() })} maxLength={8} />
            </div>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ty-ph">Phone numbers <span className="opt">(leave empty to hide)</span></label>
              <input id="ty-ph" value={f.phone} onChange={set('phone')} maxLength={80} />
            </div>
            <div className="fld">
              <label htmlFor="ty-hr">School hours <span className="opt">(leave empty to hide)</span></label>
              <input id="ty-hr" value={f.hours} onChange={set('hours')} maxLength={60} />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={CheckIcon} color="orange" title="Buttons" sub="The orange button opens a page; the grey one closes the popup." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="ty-bt">Orange button text <span className="opt">(leave empty to hide)</span></label>
              <input id="ty-bt" value={f.btn_text} onChange={set('btn_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ty-bu">Orange button opens <span className="opt">(like /courses)</span></label>
              <input id="ty-bu" value={f.btn_url} onChange={set('btn_url')} maxLength={150} placeholder="/courses" />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="ty-cl">Grey button text</label>
            <input id="ty-cl" value={f.close_text} onChange={set('close_text')} maxLength={20} />
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}>{saving ? 'Saving...' : 'Save popup'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
