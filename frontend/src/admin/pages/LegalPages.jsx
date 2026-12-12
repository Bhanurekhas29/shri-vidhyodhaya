import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { BookIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, InfoIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-advantages.css'

const MAX = 20
const DOCS = [
  ['privacy', 'Privacy Policy', 'blue', 'Opens from the “Privacy Policy” link at the bottom of every page.'],
  ['terms', 'Terms of Admission', 'orange', 'Opens from the “Terms of Admission” link at the bottom of every page.'],
]

export default function LegalPages() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/legal.php').then((r) => { if (!cancelled && r.legal) setF(r.legal) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const upd = (key, patch) => setF({ ...f, [key]: { ...f[key], ...patch } })
  const edit = (key, i, patch) => upd(key, { sections: f[key].sections.map((s, n) => (n === i ? { ...s, ...patch } : s)) })
  const move = (key, i, d) => {
    const sections = [...f[key].sections]
    ;[sections[i], sections[i + d]] = [sections[i + d], sections[i]]
    upd(key, { sections })
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/legal.php', f)
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Legal pages saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Legal Pages</h1>
        <p>The Privacy Policy and the Terms of Admission that open as popups from the footer. Each one is a title and a list of sections with a heading and text.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        {DOCS.map(([key, name, color, sub], n) => (
          <section className="set-card" style={{ '--i': n }} key={key}>
            <SectionHead icon={n === 0 ? InfoIcon : BookIcon} color={color} title={name} sub={sub} />
            <div className="fld">
              <label htmlFor={`lg-${key}-t`}>Title</label>
              <input id={`lg-${key}-t`} value={f[key].title} onChange={(e) => upd(key, { title: e.target.value })} maxLength={60} />
            </div>
            <div className="av-cards">
              {f[key].sections.map((s, i) => (
                <div className="av-card" key={i}>
                  <div className="av-top">
                    <span className="hs-num">{i + 1}</span>
                    <b>{s.heading || 'New section'}</b>
                    <div className="av-act">
                      <button type="button" onClick={() => move(key, i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                      <button type="button" onClick={() => move(key, i, 1)} disabled={i === f[key].sections.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                      <button type="button" className="del" onClick={() => upd(key, { sections: f[key].sections.filter((_, x) => x !== i) })} disabled={f[key].sections.length <= 1} aria-label="Remove section"><TrashIcon /></button>
                    </div>
                  </div>
                  <div className="fld">
                    <label htmlFor={`lg-${key}-h${i}`}>Heading</label>
                    <input id={`lg-${key}-h${i}`} value={s.heading} onChange={(e) => edit(key, i, { heading: e.target.value })} maxLength={80} />
                  </div>
                  <div className="fld" style={{ marginTop: 10 }}>
                    <label htmlFor={`lg-${key}-x${i}`}>Text</label>
                    <textarea id={`lg-${key}-x${i}`} rows={4} value={s.text} onChange={(e) => edit(key, i, { text: e.target.value })} maxLength={1500} />
                  </div>
                </div>
              ))}
            </div>
            {f[key].sections.length < MAX && <button type="button" className="fs-add" onClick={() => upd(key, { sections: [...f[key].sections, { heading: '', text: '' }] })}><PlusIcon /> Add section</button>}
          </section>
        ))}

        <section className="set-card" style={{ '--i': 2 }}>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}>{saving ? 'Saving...' : 'Save legal pages'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
