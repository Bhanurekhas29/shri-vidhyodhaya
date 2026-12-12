import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, ImageIcon, BookIcon, PlusIcon, AlertIcon, HomeIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import ClassTabs from '../components/ClassTabs.jsx'
import { COURSE_ICONS } from '../../components/courses/courseIcons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'

const CLASSES = { prekg: 'Pre-KG', lkg: 'LKG', ukg: 'UKG', grade: 'Grade 1–5' }

export default function CoursesHero({ fixedClass, onDraft }) {
  const [f, setF] = useState(null)
  const [cls, setCls] = useState(fixedClass || 'lkg')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/courses-hero.php').then((r) => { if (!cancelled && r.hero) setF(r.hero) })
    return () => { cancelled = true }
  }, [])

  // Live editor: tell the page preview about every change
  useEffect(() => { if (f && onDraft) onDraft(f.classes[cls], f.enabled) }, [f, cls]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const c = f.classes[cls]
  const edit = (patch) => setF({ ...f, classes: { ...f.classes, [cls]: { ...c, ...patch } } })
  const set = (key) => (e) => edit({ [key]: e.target.value })
  const setFeature = (i, patch) => edit({ features: c.features.map((x, n) => (n === i ? { ...x, ...patch } : x)) })
  // Always show 3 slots; an empty text hides that card
  const slots = [0, 1, 2].map((i) => c.features[i] || { icon: 'star', text: '' })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/courses-hero.php', { class: cls, enabled: f.enabled, ...c, features: slots, photo: c.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast(`${CLASSES[cls]} hero saved`)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      {!fixedClass && (
        <div className="page-head">
        <h1>Academics · Class Hero</h1>
        <p>The big welcome block for each class. Choose a class, edit it and save. Each class is saved on its own.</p>
        </div>
      )}

      {!fixedClass && <ClassTabs classes={CLASSES} value={cls} onChange={(k) => { setCls(k); setError('') }} />}

      <form className="set-stack" onSubmit={save} noValidate>
        {!fixedClass && (
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Show this section" sub="This switch is for all classes together." />
          <label className="switch-row">
            <span>Show on the Academics page<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
        </section>
        )}

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={HomeIcon} color="pink" title={`Text for ${CLASSES[cls]}`} sub="Put *stars* around the pink words in the heading." />
          <div className="fld">
            <label htmlFor="ch-p">Label <span className="opt">(small pill)</span></label>
            <input id="ch-p" value={c.pill} onChange={set('pill')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="ch-h">Heading</label>
            <input id="ch-h" value={c.heading} onChange={set('heading')} maxLength={80} />
          </div>
          <div className="fld">
            <label htmlFor="ch-tg">Tagline <span className="opt">(orange line)</span></label>
            <input id="ch-tg" value={c.tagline} onChange={set('tagline')} maxLength={70} />
          </div>
          <div className="fld">
            <label htmlFor="ch-t">Paragraph</label>
            <textarea id="ch-t" rows={4} value={c.text} onChange={set('text')} maxLength={420} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="purple" title="Buttons" sub="Leave the text empty to hide a button. #curriculum scrolls to the curriculum section." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="ch-b1t">Button 1 text</label>
              <input id="ch-b1t" value={c.btn1_text} onChange={set('btn1_text')} maxLength={40} />
            </div>
            <div className="fld">
              <label htmlFor="ch-b1u">Button 1 link</label>
              <input id="ch-b1u" value={c.btn1_url} onChange={set('btn1_url')} placeholder="#curriculum" />
            </div>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ch-b2t">Button 2 text</label>
              <input id="ch-b2t" value={c.btn2_text} onChange={set('btn2_text')} maxLength={40} />
            </div>
            <div className="fld">
              <label htmlFor="ch-b2u">Button 2 link</label>
              <input id="ch-b2u" value={c.btn2_url} onChange={set('btn2_url')} placeholder="/#enquiry" />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 3 }}>
          <SectionHead icon={BookIcon} color="green" title="Feature cards" sub="Up to 3 small cards under the buttons. Empty text hides a card." />
          {slots.map((x, i) => (
            <div className="fld" key={i}>
              <label htmlFor={`ch-f${i}`}>Card {i + 1}</label>
              <input id={`ch-f${i}`} value={x.text} onChange={(e) => setFeature(i, { text: e.target.value, icon: x.icon })} maxLength={40} />
              <div className="av-icons" style={{ marginTop: 8 }}>
                {Object.entries(COURSE_ICONS).map(([k, { label, Icon }]) => (
                  <button type="button" key={k} className={x.icon === k ? 'on' : ''} onClick={() => setFeature(i, { icon: k, text: x.text })} aria-label={label} aria-pressed={x.icon === k} title={label}><Icon /></button>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="set-card" style={{ '--i': 4 }}>
          <SectionHead icon={ImageIcon} color="pink" title="Photo and badges" sub="The picture on the right with two small floating badges." />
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
              <label htmlFor="ch-ab">Age badge <span className="opt">(dark, top)</span></label>
              <input id="ch-ab" value={c.age_badge} onChange={set('age_badge')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ch-ob">Admissions badge <span className="opt">(green dot, bottom)</span></label>
              <input id="ch-ob" value={c.open_badge} onChange={set('open_badge')} maxLength={40} />
            </div>
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : `Save ${CLASSES[cls]} hero`}</button>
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
