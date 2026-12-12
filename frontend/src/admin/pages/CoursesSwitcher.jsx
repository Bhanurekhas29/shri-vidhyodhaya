import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, BookIcon, AlertIcon, HomeIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

export default function CoursesSwitcher() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/courses-switcher.php').then((r) => { if (!cancelled && r.switcher) setF(r.switcher) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const setTab = (i, patch) => setF({ ...f, tabs: f.tabs.map((t, n) => (n === i ? { ...t, ...patch } : t)) })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/courses-switcher.php', f)
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Programme switcher saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Academics · Programme Switcher</h1>
        <p>The heading and the class tabs at the top of the Academics page. Every section below changes with the chosen class.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Show this section" sub="Switch it off to hide the heading and tabs from the Academics page." />
          <label className="switch-row">
            <span>Show on the Academics page<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={HomeIcon} color="pink" title="Heading" sub="Put *stars* around the pink words in the heading." />
          <div className="fld">
            <label htmlFor="cs-l">Label <span className="opt">(small purple pill)</span></label>
            <input id="cs-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="cs-h">Heading</label>
            <input id="cs-h" value={f.heading} onChange={set('heading')} maxLength={80} />
          </div>
          <div className="fld">
            <label htmlFor="cs-t">Short text</label>
            <textarea id="cs-t" rows={2} value={f.text} onChange={set('text')} maxLength={260} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="purple" title="Class tabs" sub="Rename a tab or hide a class you do not offer. Hidden classes disappear from the tabs." />
          {f.tabs.map((t, i) => (
            <div className="row2" key={t.key}>
              <div className="fld">
                <label htmlFor={`cs-tab${i}`}>Tab {i + 1} name</label>
                <input id={`cs-tab${i}`} value={t.label} onChange={(e) => setTab(i, { label: e.target.value })} maxLength={20} />
              </div>
              <label className="switch-row">
                <span>Show this tab<small>{t.enabled ? 'Visible' : 'Hidden'}</small></span>
                <input type="checkbox" className="switch" checked={t.enabled} onChange={(e) => setTab(i, { enabled: e.target.checked })} />
              </label>
            </div>
          ))}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save programme switcher'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
