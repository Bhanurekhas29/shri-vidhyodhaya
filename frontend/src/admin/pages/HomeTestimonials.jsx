import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, ChatIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'

const MAX = 8

export default function HomeTestimonials() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [pickFor, setPickFor] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-testimonials.php').then((r) => { if (!cancelled && r.testimonials) setF(r.testimonials) })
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
  const add = () => setF({ ...f, items: [...f.items, { photo: null, stars: 5, name: '', role: '', quote: '' }] })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/home-testimonials.php', { ...f, items: f.items.map((c) => ({ ...c, photo: c.photo?.file || '' })) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Testimonials saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Parent Testimonials</h1>
        <p>The “Happy Parents, Happy Little Learners” section with a slider of parent words.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="purple" title="Heading" sub="The small label, the title, a short text and the heading of the slider card." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="ts-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="ts-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="ts-h">Title</label>
            <input id="ts-h" value={f.heading} onChange={set('heading')} maxLength={90} />
            <span className="hint"><InfoIcon /> Words between *stars* are purple and words between ~tildes~ are orange, like Happy Parents, *Happy Little* ~Learners.~</span>
          </div>
          <div className="fld">
            <label htmlFor="ts-t">Short text</label>
            <textarea id="ts-t" rows={3} value={f.text} onChange={set('text')} maxLength={220} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ts-cl">Card small heading</label>
              <input id="ts-cl" value={f.card_label} onChange={set('card_label')} maxLength={40} />
            </div>
            <div className="fld">
              <label htmlFor="ts-ct">Card title</label>
              <input id="ts-ct" value={f.card_title} onChange={set('card_title')} maxLength={50} />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={ChatIcon} color="pink" title="Parent words" sub={`Up to ${MAX}. Each parent has a photo, their words, name and role. Visitors slide through them.`} />
          <div className="av-cards">
            {f.items.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{c.name || 'New parent'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.items.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, items: f.items.filter((_, n) => n !== i) })} aria-label="Remove parent"><TrashIcon /></button>
                  </div>
                </div>
                <div className="av-body">
                  <div className="av-photo">
                    {c.photo ? <img src={c.photo.url} alt="" /> : <span><ImageIcon /> No photo</span>}
                    <button type="button" className="btn-sm" onClick={() => setPickFor(i)}>{c.photo ? 'Change photo' : 'Choose photo'}</button>
                  </div>
                  <div className="av-fields">
                    <div className="row2">
                      <div className="fld">
                        <label htmlFor={`ts-n${i}`}>Name</label>
                        <input id={`ts-n${i}`} value={c.name} onChange={(e) => edit(i, { name: e.target.value })} maxLength={40} />
                      </div>
                      <div className="fld">
                        <label htmlFor={`ts-r${i}`}>Role <span className="opt">(like “Parent of a Pre-KG Student”)</span></label>
                        <input id={`ts-r${i}`} value={c.role} onChange={(e) => edit(i, { role: e.target.value })} maxLength={50} />
                      </div>
                    </div>
                    <div className="fld">
                      <label htmlFor={`ts-alt${i}`}>Photo description (alt text) <span className="opt">(for Google and screen readers)</span></label>
                      <textarea id={`ts-alt${i}`} rows={2} value={c.alt || ''} onChange={(e) => edit(i, { alt: e.target.value })} maxLength={200} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`ts-q${i}`}>Their words</label>
                      <textarea id={`ts-q${i}`} rows={4} value={c.quote} onChange={(e) => edit(i, { quote: e.target.value })} maxLength={300} />
                      <span className="hint">{c.quote.length}/300</span>
                    </div>
                    <div className="fld">
                      <label htmlFor={`ts-s${i}`}>Stars</label>
                      <select id={`ts-s${i}`} value={c.stars} onChange={(e) => edit(i, { stars: Number(e.target.value) })}>
                        {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} {n === 1 ? 'star' : 'stars'}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {f.items.length < MAX && <button type="button" className="fs-add" onClick={add}><PlusIcon /> Add parent</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Testimonials'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {pickFor !== null && (
        <ImagePicker
          picked={f.items[pickFor]?.photo ? [f.items[pickFor].photo.file] : []}
          room={1}
          max={1}
          single
          onClose={() => setPickFor(null)}
          onAdd={(im) => edit(pickFor, { photo: { file: im.file, url: im.url } })}
        />
      )}
    </>
  )
}
