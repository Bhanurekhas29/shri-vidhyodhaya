import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import ClassTabs from '../components/ClassTabs.jsx'
import { COURSE_ICONS } from '../../components/courses/courseIcons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'
import '../styles/footer-settings.css'

const CLASSES = { prekg: 'Pre-KG', lkg: 'LKG', ukg: 'UKG', grade: 'Grade 1–5' }

function IconPick({ value, onPick }) {
  return (
    <div className="av-icons">
      {Object.entries(COURSE_ICONS).map(([k, { label, Icon }]) => (
        <button type="button" key={k} className={value === k ? 'on' : ''} onClick={() => onPick(k)} aria-label={label} aria-pressed={value === k} title={label}><Icon /></button>
      ))}
    </div>
  )
}

export default function CoursesMilestones({ fixedClass, onDraft }) {
  const [f, setF] = useState(null)
  const [cls, setCls] = useState(fixedClass || 'lkg')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/courses-milestones.php').then((r) => { if (!cancelled && r.milestones) setF(r.milestones) })
    return () => { cancelled = true }
  }, [])

  // Live editor: tell the page preview about every change
  useEffect(() => { if (f && onDraft) onDraft(f.classes[cls], f.enabled) }, [f, cls]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const c = f.classes[cls]
  const upd = (patch) => setF({ ...f, classes: { ...f.classes, [cls]: { ...c, ...patch } } })
  const set = (key) => (e) => upd({ [key]: e.target.value })
  const edit = (i, patch) => upd({ cards: c.cards.map((x, n) => (n === i ? { ...x, ...patch } : x)) })
  const editVal = (i, patch) => upd({ values: c.values.map((x, n) => (n === i ? { ...x, ...patch } : x)) })
  const move = (i, d) => {
    const cards = [...c.cards]
    ;[cards[i], cards[i + d]] = [cards[i + d], cards[i]]
    upd({ cards })
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/courses-milestones.php', { class: cls, enabled: f.enabled, ...c, photo: c.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast(`${CLASSES[cls]} milestones saved`)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      {!fixedClass && (
        <div className="page-head">
        <h1>Academics · Developmental Milestones</h1>
        <p>Numbered cards beside a photo with a floating badge, for each class. Choose a class, edit it and save. Each class is saved on its own.</p>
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
            <label htmlFor="cm-l">Label <span className="opt">(small pill)</span></label>
            <input id="cm-l" value={c.pill} onChange={set('pill')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="cm-h">Heading</label>
            <input id="cm-h" value={c.heading} onChange={set('heading')} maxLength={80} />
          </div>
          <div className="fld">
            <label htmlFor="cm-t">Short text</label>
            <textarea id="cm-t" rows={3} value={c.text} onChange={set('text')} maxLength={300} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="blue" title={`Numbered cards for ${CLASSES[cls]}`} sub="Between 2 and 5 cards, numbered 1, 2, 3 in this order. Use the arrows to change their order." />
          <div className="av-cards">
            {c.cards.map((x, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{x.title || 'New card'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === c.cards.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => upd({ cards: c.cards.filter((_, n) => n !== i) })} disabled={c.cards.length <= 2} aria-label="Remove card"><TrashIcon /></button>
                  </div>
                </div>
                <div className="av-body" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
                  <div className="av-fields">
                    <div className="fld">
                      <label htmlFor={`cm-ti${i}`}>Title</label>
                      <input id={`cm-ti${i}`} value={x.title} onChange={(e) => edit(i, { title: e.target.value })} maxLength={40} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`cm-tx${i}`}>Text</label>
                      <textarea id={`cm-tx${i}`} rows={2} value={x.text} onChange={(e) => edit(i, { text: e.target.value })} maxLength={160} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {c.cards.length < 5 && <button type="button" className="fs-add" onClick={() => upd({ cards: [...c.cards, { title: '', text: '' }] })}><PlusIcon /> Add card</button>}
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={ImageIcon} color="pink" title="Photo, floating badge and round badges" sub="The big photo, the white badge on it, and up to 4 small round value badges beside it." />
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
              <label htmlFor="cm-bt">Badge title</label>
              <input id="cm-bt" value={c.badge_title} onChange={set('badge_title')} maxLength={40} />
            </div>
            <div className="fld">
              <label htmlFor="cm-bx">Badge text</label>
              <input id="cm-bx" value={c.badge_text} onChange={set('badge_text')} maxLength={80} />
            </div>
          </div>
          <div>
            <span className="av-lbl">Badge icon</span>
            <IconPick value={c.badge_icon} onPick={(k) => upd({ badge_icon: k })} />
          </div>
          <div className="av-cards">
            {c.values.map((v, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{v.label || 'New round badge'}</b>
                  <div className="av-act">
                    <button type="button" className="del" onClick={() => upd({ values: c.values.filter((_, n) => n !== i) })} aria-label="Remove badge"><TrashIcon /></button>
                  </div>
                </div>
                <div className="fld">
                  <label htmlFor={`cm-v${i}`}>Label</label>
                  <input id={`cm-v${i}`} value={v.label} onChange={(e) => editVal(i, { label: e.target.value })} maxLength={20} />
                </div>
                <IconPick value={v.icon} onPick={(k) => editVal(i, { icon: k })} />
              </div>
            ))}
          </div>
          {c.values.length < 4 && <button type="button" className="fs-add" onClick={() => upd({ values: [...c.values, { icon: 'star', label: '' }] })}><PlusIcon /> Add round badge</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : `Save ${CLASSES[cls]} milestones`}</button>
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
