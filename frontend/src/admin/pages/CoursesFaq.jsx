import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-advantages.css'

const MAX = 20

const CLASSES = { prekg: 'Pre-KG', lkg: 'LKG', ukg: 'UKG', grade: 'Grade 1–5' }

// Courses FAQ for one class (used inside the class page)
export default function CoursesFaq({ fixedClass, onDraft }) {
  const cls = fixedClass || 'prekg'
  const [all, setAll] = useState(null)
  const f = all && { enabled: all.enabled, ...all.classes[cls] }
  const setF = (n) => setAll({ ...all, enabled: n.enabled, classes: { ...all.classes, [cls]: { label: n.label, heading: n.heading, text: n.text, items: n.items } } })
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/courses-faq.php').then((r) => { if (!cancelled && r.faq) setAll(r.faq) })
    return () => { cancelled = true }
  }, [])

  useEffect(() => { if (f && onDraft) onDraft(all.classes[cls], all.enabled) }, [all]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const edit = (i, patch) => setF({ ...f, items: f.items.map((c, n) => (n === i ? { ...c, ...patch } : c)) })
  const move = (i, d) => {
    const items = [...f.items]
    ;[items[i], items[i + d]] = [items[i + d], items[i]]
    setF({ ...f, items })
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/courses-faq.php', { ...f, class: cls })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast(`${CLASSES[cls]} FAQ saved`)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Heading" sub="The small label, the title and a short line." />
          <div className="fld">
            <label htmlFor="cfq-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="cfq-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="cfq-h">Title</label>
            <input id="cfq-h" value={f.heading} onChange={set('heading')} maxLength={100} />
          </div>
          <div className="fld">
            <label htmlFor="cfq-t">Short text</label>
            <textarea id="cfq-t" rows={2} value={f.text} onChange={set('text')} maxLength={200} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="green" title="Questions" sub={`Up to ${MAX} questions. Use the arrows to change their order.`} />
          <div className="av-cards">
            {f.items.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{c.q || 'New question'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.items.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, items: f.items.filter((_, n) => n !== i) })} aria-label="Remove question"><TrashIcon /></button>
                  </div>
                </div>
                <div className="fld">
                  <label htmlFor={`cfq-q${i}`}>Question</label>
                  <input id={`cfq-q${i}`} value={c.q} onChange={(e) => edit(i, { q: e.target.value })} maxLength={160} />
                </div>
                <div className="fld" style={{ marginTop: 10 }}>
                  <label htmlFor={`cfq-a${i}`}>Answer</label>
                  <textarea id={`cfq-a${i}`} rows={3} value={c.a} onChange={(e) => edit(i, { a: e.target.value })} maxLength={600} />
                </div>
              </div>
            ))}
          </div>
          {f.items.length < MAX && <button type="button" className="fs-add" onClick={() => setF({ ...f, items: [...f.items, { q: '', a: '' }] })}><PlusIcon /> Add question</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save FAQ'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
