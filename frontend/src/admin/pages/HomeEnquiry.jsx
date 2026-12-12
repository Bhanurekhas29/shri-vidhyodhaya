import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, InfoIcon, AlertIcon, InboxIcon, PhoneIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'

export default function HomeEnquiry() {
  const [f, setF] = useState(null)
  const [lists, setLists] = useState({ features: '', programmes: '' })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-enquiry.php').then((r) => {
      if (cancelled || !r.enquiry) return
      setF(r.enquiry)
      setLists({ features: r.enquiry.features.join('\n'), programmes: r.enquiry.programmes.join('\n') })
    })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const toList = (t) => t.split('\n').map((l) => l.trim()).filter(Boolean)

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/home-enquiry.php', { ...f, features: toList(lists.features), programmes: toList(lists.programmes) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Enquiry form saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Admission Enquiry</h1>
        <p>The orange section with the “Request Admission Information” form. Every submission goes to <b>Enquiries</b>.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Left side" sub="The pill, the title, the text, the tick lines and the phone box." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors. The “Admission Enquiry” buttons will have nowhere to go.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="eq-p">Pill text <span className="opt">(small label on top, optional)</span></label>
            <input id="eq-p" value={f.pill} onChange={set('pill')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="eq-h">Title</label>
            <input id="eq-h" value={f.heading} onChange={set('heading')} maxLength={80} />
          </div>
          <div className="fld">
            <label htmlFor="eq-t">Short text</label>
            <textarea id="eq-t" rows={3} value={f.text} onChange={set('text')} maxLength={260} />
          </div>
          <div className="fld">
            <label htmlFor="eq-f">Tick lines <span className="opt">(one per line, up to 5)</span></label>
            <textarea id="eq-f" rows={4} value={lists.features} onChange={(e) => setLists({ ...lists, features: e.target.value })} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="eq-dl">Phone box label</label>
              <input id="eq-dl" value={f.desk_label} onChange={set('desk_label')} maxLength={40} />
            </div>
            <div className="fld">
              <label htmlFor="eq-dp">Phone numbers</label>
              <input id="eq-dp" value={f.desk_phone} onChange={set('desk_phone')} maxLength={60} />
              <span className="hint"><PhoneIcon /> Shown as written. The first number becomes a tap-to-call link.</span>
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={InboxIcon} color="blue" title="The form" sub="Parents fill: name, mobile, child’s name, child’s age, programme and optional notes." />
          <div className="fld">
            <label htmlFor="eq-ft">Form title</label>
            <input id="eq-ft" value={f.form_title} onChange={set('form_title')} maxLength={60} />
          </div>
          <div className="fld">
            <label htmlFor="eq-fx">Form text</label>
            <textarea id="eq-fx" rows={2} value={f.form_text} onChange={set('form_text')} maxLength={200} />
          </div>
          <div className="fld">
            <label htmlFor="eq-pr">Programme choices <span className="opt">(one per line, up to 12 — this is the dropdown list)</span></label>
            <textarea id="eq-pr" rows={8} value={lists.programmes} onChange={(e) => setLists({ ...lists, programmes: e.target.value })} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="eq-bt">Button text</label>
              <input id="eq-bt" value={f.btn_text} onChange={set('btn_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="eq-sc">Thank-you message <span className="opt">(shown after sending)</span></label>
              <input id="eq-sc" value={f.success} onChange={set('success')} maxLength={120} />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="eq-n">Privacy note <span className="opt">(small text under the button)</span></label>
            <textarea id="eq-n" rows={2} value={f.note} onChange={set('note')} maxLength={200} />
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Enquiry form'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
