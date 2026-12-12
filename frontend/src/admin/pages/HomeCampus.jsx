import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { CAMPUS_ICONS, CAMPUS_THEMES } from '../../components/home/campusTheme.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-advantages.css'

const MAX = 6

export default function HomeCampus() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-campus.php').then((r) => { if (!cancelled && r.campus) setF(r.campus) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const edit = (i, patch) => setF({ ...f, items: f.items.map((c, n) => (n === i ? { ...c, ...patch } : c)) })
  const move = (i, d) => {
    const items = [...f.items]
    ;[items[i], items[i + d]] = [items[i + d], items[i]]
    setF({ ...f, items })
  }
  const add = () => setF({ ...f, items: [...f.items, { theme: 'yellow', icon: 'star', title: '', text: '' }] })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/home-campus.php', f)
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Campus section saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Our Nurturing Campus</h1>
        <p>The yellow “A Safe Space to Shine” section with feature boxes.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Heading" sub="The small label, the title and a short line." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="cp-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="cp-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="cp-h">Title</label>
            <input id="cp-h" value={f.heading} onChange={set('heading')} maxLength={80} />
            <span className="hint"><InfoIcon /> Words between *stars* are orange, like *Shine.*</span>
          </div>
          <div className="fld">
            <label htmlFor="cp-t">Short text</label>
            <textarea id="cp-t" rows={2} value={f.text} onChange={set('text')} maxLength={200} />
          </div>
          <div className="fld">
            <label htmlFor="cp-g">Word before the box number <span className="opt">(shows “Feature 01”, “Feature 02”...)</span></label>
            <input id="cp-g" value={f.tag} onChange={set('tag')} maxLength={20} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="green" title="Feature boxes" sub={`Up to ${MAX} boxes. Use the arrows to change their order.`} />
          <div className="av-cards">
            {f.items.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{c.title || 'New box'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.items.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, items: f.items.filter((_, n) => n !== i) })} aria-label="Remove box"><TrashIcon /></button>
                  </div>
                </div>
                <div className="fld">
                  <label htmlFor={`cp-ti${i}`}>Title</label>
                  <input id={`cp-ti${i}`} value={c.title} onChange={(e) => edit(i, { title: e.target.value })} maxLength={40} />
                </div>
                <div className="fld" style={{ marginTop: 10 }}>
                  <label htmlFor={`cp-tx${i}`}>Text</label>
                  <textarea id={`cp-tx${i}`} rows={2} value={c.text} onChange={(e) => edit(i, { text: e.target.value })} maxLength={140} />
                </div>
                <div className="av-pick">
                  <div>
                    <span className="av-lbl">Colour</span>
                    <div className="av-swatches">
                      {Object.entries(CAMPUS_THEMES).map(([k, v]) => (
                        <button type="button" key={k} className={c.theme === k ? 'on' : ''} style={{ background: v.swatch }} onClick={() => edit(i, { theme: k })} aria-label={v.label} aria-pressed={c.theme === k} title={v.label} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="av-lbl">Icon</span>
                    <div className="av-icons">
                      {Object.entries(CAMPUS_ICONS).map(([k, { label, Icon }]) => (
                        <button type="button" key={k} className={c.icon === k ? 'on' : ''} onClick={() => edit(i, { icon: k })} aria-label={label} aria-pressed={c.icon === k} title={label}><Icon /></button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {f.items.length < MAX && <button type="button" className="fs-add" onClick={add}><PlusIcon /> Add box</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Campus section'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
