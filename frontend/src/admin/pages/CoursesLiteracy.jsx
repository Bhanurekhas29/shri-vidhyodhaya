import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import ClassTabs from '../components/ClassTabs.jsx'
import { COURSE_ACCENTS } from '../../components/courses/courseAccents.js'
import { COURSE_ICONS } from '../../components/courses/courseIcons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'
import '../styles/footer-settings.css'

const CLASSES = { prekg: 'Pre-KG', lkg: 'LKG', ukg: 'UKG', grade: 'Grade 1–5' }
const MAX = 6
const MIN = 2

export default function CoursesLiteracy({ fixedClass, onDraft }) {
  const [f, setF] = useState(null)
  const [cls, setCls] = useState(fixedClass || 'lkg')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/courses-literacy.php').then((r) => { if (!cancelled && r.literacy) setF(r.literacy) })
    return () => { cancelled = true }
  }, [])

  // Live editor: tell the page preview about every change
  useEffect(() => { if (f && onDraft) onDraft(f.classes[cls], f.enabled) }, [f, cls]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const c = f.classes[cls]
  const upd = (patch) => setF({ ...f, classes: { ...f.classes, [cls]: { ...c, ...patch } } })
  const set = (key) => (e) => upd({ [key]: e.target.value })
  const edit = (i, patch) => upd({ cards: c.cards.map((x, n) => (n === i ? { ...x, ...patch } : x)) })
  const move = (i, d) => {
    const cards = [...c.cards]
    ;[cards[i], cards[i + d]] = [cards[i + d], cards[i]]
    upd({ cards })
  }
  const add = () => upd({ cards: [...c.cards, { color: 'purple', icon: 'star', title: '', text: '' }] })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/courses-literacy.php', { class: cls, enabled: f.enabled, ...c, photo: c.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast(`${CLASSES[cls]} section saved`)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      {!fixedClass && (
        <div className="page-head">
        <h1>Academics · Language & Literacy</h1>
        <p>A focus section with small cards and a big photo for each class. Choose a class, edit it and save. Each class is saved on its own.</p>
        </div>
      )}

      {!fixedClass && <ClassTabs classes={CLASSES} value={cls} onChange={(k) => { setCls(k); setError(''); setPicking(false) }} />}

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title={`Heading for ${CLASSES[cls]}`} sub="The pill, the big heading and a short paragraph. Put *stars* around coloured words." />
          {!fixedClass && (
          <label className="switch-row">
            <span>Show this section (all classes)<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          )}
          <div className="fld">
            <label htmlFor="cl-l">Label <span className="opt">(small pink pill)</span></label>
            <input id="cl-l" value={c.pill} onChange={set('pill')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="cl-h">Heading</label>
            <input id="cl-h" value={c.heading} onChange={set('heading')} maxLength={80} />
          </div>
          <div className="fld">
            <label htmlFor="cl-t">Short text</label>
            <textarea id="cl-t" rows={3} value={c.text} onChange={set('text')} maxLength={300} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="blue" title={`Small cards for ${CLASSES[cls]}`} sub={`Between ${MIN} and ${MAX} cards, shown two across. Use the arrows to change their order.`} />
          <div className="av-cards">
            {c.cards.map((x, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{x.title || 'New card'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === c.cards.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => upd({ cards: c.cards.filter((_, n) => n !== i) })} disabled={c.cards.length <= MIN} aria-label="Remove card"><TrashIcon /></button>
                  </div>
                </div>
                <div className="av-body" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
                  <div className="av-fields">
                    <div className="fld">
                      <label htmlFor={`cl-ti${i}`}>Title</label>
                      <input id={`cl-ti${i}`} value={x.title} onChange={(e) => edit(i, { title: e.target.value })} maxLength={35} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`cl-tx${i}`}>Text</label>
                      <textarea id={`cl-tx${i}`} rows={2} value={x.text} onChange={(e) => edit(i, { text: e.target.value })} maxLength={140} />
                    </div>
                  </div>
                </div>
                <div className="av-pick">
                  <div>
                    <span className="av-lbl">Colour</span>
                    <div className="av-swatches">
                      {Object.entries(COURSE_ACCENTS).map(([k, v]) => (
                        <button type="button" key={k} className={x.color === k ? 'on' : ''} style={{ background: v.swatch }} onClick={() => edit(i, { color: k })} aria-label={v.label} aria-pressed={x.color === k} title={v.label} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="av-lbl">Icon</span>
                    <div className="av-icons">
                      {Object.entries(COURSE_ICONS).map(([k, { label, Icon }]) => (
                        <button type="button" key={k} className={x.icon === k ? 'on' : ''} onClick={() => edit(i, { icon: k })} aria-label={label} aria-pressed={x.icon === k} title={label}><Icon /></button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {c.cards.length < MAX && <button type="button" className="fs-add" onClick={add}><PlusIcon /> Add card</button>}
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={ImageIcon} color="pink" title="Photo and note" sub="The big photo on the right with a small white note on its bottom edge." />
          <div className="ap-photo">
            {c.photo ? <img src={c.photo.url} alt="" /> : <div className="ap-none"><ImageIcon /> No photo chosen</div>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking(true)}>{c.photo ? 'Change photo' : <><PlusIcon /> Choose photo</>}</button>
            </div>
          </div>
          <div className="fld">
            <label htmlFor="c-palt">Photo description <span className="opt">(read aloud by screen readers and used by search engines)</span></label>
            <input id="c-palt" value={c.photo_alt || ''} onChange={set('photo_alt')} maxLength={200} placeholder="Describe what the photo shows" />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="cl-nt">Note title</label>
              <input id="cl-nt" value={c.note_title} onChange={set('note_title')} maxLength={40} />
            </div>
            <div className="fld">
              <label htmlFor="cl-nx">Note text</label>
              <input id="cl-nx" value={c.note_text} onChange={set('note_text')} maxLength={80} />
            </div>
          </div>
          <div>
            <span className="av-lbl">Note icon</span>
            <div className="av-icons">
              {Object.entries(COURSE_ICONS).map(([k, { label, Icon }]) => (
                <button type="button" key={k} className={c.note_icon === k ? 'on' : ''} onClick={() => upd({ note_icon: k })} aria-label={label} aria-pressed={c.note_icon === k} title={label}><Icon /></button>
              ))}
            </div>
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : `Save ${CLASSES[cls]} section`}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {picking && (
        <ImagePicker
          picked={c.photo ? [c.photo.file] : []}
          room={1}
          max={1}
          single
          onClose={() => setPicking(false)}
          onAdd={(im) => setF((cur) => ({ ...cur, classes: { ...cur.classes, [cls]: { ...cur.classes[cls], photo: { file: im.file, url: im.url } } } }))}
        />
      )}
    </>
  )
}
