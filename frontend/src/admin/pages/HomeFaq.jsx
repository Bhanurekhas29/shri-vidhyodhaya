import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-advantages.css'

const MAX = 20

export default function HomeFaq() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-faq.php').then((r) => { if (!cancelled && r.faq) setF(r.faq) })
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

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/home-faq.php', f)
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('FAQ saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Frequently Asked Questions</h1>
        <p>Questions and answers for parents. They also help Google show your answers in search.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Heading" sub="The small label, the title and a short line." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="fq-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="fq-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="fq-h">Title</label>
            <input id="fq-h" value={f.heading} onChange={set('heading')} maxLength={100} />
          </div>
          <div className="fld">
            <label htmlFor="fq-t">Short text</label>
            <textarea id="fq-t" rows={2} value={f.text} onChange={set('text')} maxLength={200} />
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
                  <label htmlFor={`fq-q${i}`}>Question</label>
                  <input id={`fq-q${i}`} value={c.q} onChange={(e) => edit(i, { q: e.target.value })} maxLength={160} />
                </div>
                <div className="fld" style={{ marginTop: 10 }}>
                  <label htmlFor={`fq-a${i}`}>Answer</label>
                  <textarea id={`fq-a${i}`} rows={3} value={c.a} onChange={(e) => edit(i, { a: e.target.value })} maxLength={600} />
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
