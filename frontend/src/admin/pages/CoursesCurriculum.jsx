import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import ClassTabs from '../components/ClassTabs.jsx'
import { COURSE_COLORS } from '../../components/courses/courseColors.js'
import { COURSE_ICONS } from '../../components/courses/courseIcons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'
import '../styles/footer-settings.css'

const CLASSES = { prekg: 'Pre-KG', lkg: 'LKG', ukg: 'UKG', grade: 'Grade 1–5' }
const MAX = 9
const MIN = 3

export default function CoursesCurriculum({ fixedClass, onDraft }) {
  const [f, setF] = useState(null)
  const [cls, setCls] = useState(fixedClass || 'lkg')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [pickFor, setPickFor] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/courses-curriculum.php').then((r) => { if (!cancelled && r.curriculum) setF(r.curriculum) })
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
  const add = () => upd({ cards: [...c.cards, { color: 'purple', icon: 'star', photo: null, title: '', text: '', tag: '' }] })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/courses-curriculum.php', { class: cls, enabled: f.enabled, ...c, cards: c.cards.map((x) => ({ ...x, photo: x.photo?.file || '' })) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast(`${CLASSES[cls]} curriculum saved`)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      {!fixedClass && (
        <div className="page-head">
        <h1>Academics · Core Curriculum</h1>
        <p>The coloured learning cards for each class. Choose a class, edit it and save. Each class is saved on its own.</p>
        </div>
      )}

      {!fixedClass && <ClassTabs classes={CLASSES} value={cls} onChange={(k) => { setCls(k); setError(''); setPickFor(null) }} />}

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
            <label htmlFor="cc-l">Label <span className="opt">(small blue pill)</span></label>
            <input id="cc-l" value={c.pill} onChange={set('pill')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="cc-h">Heading</label>
            <input id="cc-h" value={c.heading} onChange={set('heading')} maxLength={90} />
          </div>
          <div className="fld">
            <label htmlFor="cc-t">Short text</label>
            <textarea id="cc-t" rows={3} value={c.text} onChange={set('text')} maxLength={320} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="blue" title={`Cards for ${CLASSES[cls]}`} sub={`Between ${MIN} and ${MAX} cards. Use the arrows to change their order.`} />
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
                <div className="av-body">
                  <div className="av-photo">
                    {x.photo ? <img src={x.photo.url} alt="" /> : <span><ImageIcon /> No photo</span>}
                    <button type="button" className="btn-sm" onClick={() => setPickFor(i)}>{x.photo ? 'Change photo' : 'Choose photo'}</button>
                  </div>
                  <div className="av-fields">
                    <div className="fld">
                      <label htmlFor={`c-alt${i}`}>Photo description <span className="opt">(for screen readers and search)</span></label>
                      <input id={`c-alt${i}`} value={x.alt || ''} onChange={(e) => edit(i, { alt: e.target.value })} maxLength={200} placeholder="Describe what the photo shows" />
                    </div>
                    <div className="fld">
                      <label htmlFor={`cc-ti${i}`}>Title</label>
                      <input id={`cc-ti${i}`} value={x.title} onChange={(e) => edit(i, { title: e.target.value })} maxLength={30} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`cc-tx${i}`}>Text</label>
                      <textarea id={`cc-tx${i}`} rows={3} value={x.text} onChange={(e) => edit(i, { text: e.target.value })} maxLength={200} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`cc-tg${i}`}>Tag <span className="opt">(small pill at the bottom)</span></label>
                      <input id={`cc-tg${i}`} value={x.tag} onChange={(e) => edit(i, { tag: e.target.value })} maxLength={25} />
                    </div>
                  </div>
                </div>
                <div className="av-pick">
                  <div>
                    <span className="av-lbl">Colour</span>
                    <div className="av-swatches">
                      {Object.entries(COURSE_COLORS).map(([k, v]) => (
                        <button type="button" key={k} className={x.color === k ? 'on' : ''} style={{ background: v.swatch }} onClick={() => edit(i, { color: k })} aria-label={v.label} aria-pressed={x.color === k} title={v.label} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="av-lbl">Icon <span className="opt">(white circle on the photo)</span></span>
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
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : `Save ${CLASSES[cls]} curriculum`}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {pickFor !== null && (
        <ImagePicker
          picked={c.cards[pickFor]?.photo ? [c.cards[pickFor].photo.file] : []}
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
