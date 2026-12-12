import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, BookIcon, AlertIcon, HomeIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'

export default function AboutVm() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-vm.php').then((r) => { if (!cancelled && r.vm) setF(r.vm) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-vm.php', f)
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Vision & Mission saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · Our Vision & Our Mission</h1>
        <p>Two cards side by side, just below Our Leadership.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Show this section" sub="Switch it off to hide the section from the About Us page." />
          <label className="switch-row">
            <span>Show on the About Us page<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="orange" title="Our Vision" sub="The left card." />
          <div className="fld">
            <label htmlFor="vm-vt">Title</label>
            <input id="vm-vt" value={f.vision_title} onChange={set('vision_title')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="vm-vx">Text</label>
            <textarea id="vm-vx" rows={4} value={f.vision_text} onChange={set('vision_text')} maxLength={400} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="pink" title="Our Mission" sub="The right card." />
          <div className="fld">
            <label htmlFor="vm-mt">Title</label>
            <input id="vm-mt" value={f.mission_title} onChange={set('mission_title')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="vm-mx">Text</label>
            <textarea id="vm-mx" rows={4} value={f.mission_text} onChange={set('mission_text')} maxLength={400} />
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Vision & Mission'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
