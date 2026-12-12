import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, BookIcon, AlertIcon, HomeIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'

export default function AboutForm() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-form.php').then((r) => { if (!cancelled && r.form) setF(r.form) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-form.php', f)
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Admission Form saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · Admission Form</h1>
        <p>The enquiry form after Life & Celebrations. Submissions arrive in Enquiries; the course list comes from Home · Admission Enquiry.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Show this section" sub="Switch it off to hide the form from the About Us page." />
          <label className="switch-row">
            <span>Show on the About Us page<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="pink" title="Text" sub="Heading area, button and messages." />
          <div className="fld">
            <label htmlFor="af-l">Small label</label>
            <input id="af-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="af-h">Heading</label>
            <input id="af-h" value={f.heading} onChange={set('heading')} maxLength={100} />
          </div>
          <div className="fld">
            <label htmlFor="af-t">Short text</label>
            <textarea id="af-t" rows={2} value={f.text} onChange={set('text')} maxLength={200} />
          </div>
          <div className="fld">
            <label htmlFor="af-b">Button text</label>
            <input id="af-b" value={f.btn_text} onChange={set('btn_text')} maxLength={30} />
          </div>
          <div className="fld">
            <label htmlFor="af-n">Note under the button</label>
            <input id="af-n" value={f.note} onChange={set('note')} maxLength={200} />
          </div>
          <div className="fld">
            <label htmlFor="af-s">Thank-you message</label>
            <input id="af-s" value={f.success} onChange={set('success')} maxLength={200} />
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Admission Form'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
