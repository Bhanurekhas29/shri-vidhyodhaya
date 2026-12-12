import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, AlertIcon, LinkIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import ClassTabs from '../components/ClassTabs.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

const CLASSES = { prekg: 'Pre-KG', lkg: 'LKG', ukg: 'UKG', grade: 'Grade 1–5' }

export default function CoursesAdmission({ fixedClass, onDraft }) {
  const [f, setF] = useState(null)
  const [cls, setCls] = useState(fixedClass || 'lkg')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/courses-admission.php').then((r) => { if (!cancelled && r.admission) setF(r.admission) })
    return () => { cancelled = true }
  }, [])

  // Live editor: tell the page preview about every change
  useEffect(() => { if (f && onDraft) onDraft(f.classes[cls], f.enabled) }, [f, cls]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const c = f.classes[cls]
  const upd = (patch) => setF({ ...f, classes: { ...f.classes, [cls]: { ...c, ...patch } } })
  const set = (key) => (e) => upd({ [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const features = c.features.map((l) => l.trim()).filter(Boolean)
    const res = await post('/admin/courses-admission.php', { class: cls, enabled: f.enabled, ...c, features, photo: c.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast(`${CLASSES[cls]} banner saved`)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      {!fixedClass && (
        <div className="page-head">
        <h1>Academics · Admissions Banner</h1>
        <p>The orange “Join this class” banner at the bottom of the page. Choose a class, edit it and save. Each class is saved on its own.</p>
        </div>
      )}

      {!fixedClass && <ClassTabs classes={CLASSES} value={cls} onChange={(k) => { setCls(k); setError(''); setPicking(false) }} />}

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="pink" title={`Text for ${CLASSES[cls]}`} sub="The label, the title, a short text and the tick lines." />
          {!fixedClass && (
          <label className="switch-row">
            <span>Show this section (all classes)<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          )}
          <div className="fld">
            <label htmlFor="ca-l">Label <span className="opt">(white pill, optional)</span></label>
            <input id="ca-l" value={c.label} onChange={set('label')} maxLength={30} />
          </div>
          <div className="fld">
            <label htmlFor="ca-h">Title</label>
            <input id="ca-h" value={c.heading} onChange={set('heading')} maxLength={80} />
            <span className="hint"><InfoIcon /> Words between *stars* are yellow, like *LKG?*</span>
          </div>
          <div className="fld">
            <label htmlFor="ca-t">Short text</label>
            <textarea id="ca-t" rows={3} value={c.text} onChange={set('text')} maxLength={220} />
          </div>
          <div className="fld">
            <label htmlFor="ca-f">Tick lines <span className="opt">(one per line, up to 6)</span></label>
            <textarea id="ca-f" rows={4} value={c.features.join('\n')} onChange={(e) => upd({ features: e.target.value.split('\n') })} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={LinkIcon} color="orange" title="Buttons and hotline" sub="Clear a button's text to hide it. The hotline shows as a call link under the buttons." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="ca-b1">Yellow button text</label>
              <input id="ca-b1" value={c.btn1_text} onChange={set('btn1_text')} maxLength={25} />
            </div>
            <div className="fld">
              <label htmlFor="ca-u1">Yellow button link</label>
              <input id="ca-u1" value={c.btn1_url} onChange={set('btn1_url')} placeholder="/#enquiry or https://..." />
            </div>
            <div className="fld">
              <label htmlFor="ca-b2">Outlined button text</label>
              <input id="ca-b2" value={c.btn2_text} onChange={set('btn2_text')} maxLength={25} />
            </div>
            <div className="fld">
              <label htmlFor="ca-u2">Outlined button link</label>
              <input id="ca-u2" value={c.btn2_url} onChange={set('btn2_url')} placeholder="/#enquiry or https://..." />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="ca-hot">Direct hotline <span className="opt">(optional)</span></label>
            <input id="ca-hot" value={c.hotline} onChange={set('hotline')} maxLength={30} placeholder="+91 9445900092" />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={ImageIcon} color="purple" title="Photo" sub="A child photo with a plain background works best." />
          <div className="ap-photo">
            {c.photo ? <img src={c.photo.url} alt="" /> : <span className="ap-none"><ImageIcon /> No photo</span>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking(true)}>{c.photo ? 'Change photo' : 'Choose photo'}</button>
              {c.photo && <button type="button" className="btn-sm" onClick={() => upd({ photo: null })}>Remove</button>}
            </div>
          </div>
          <div className="fld">
            <label htmlFor="c-palt">Photo description <span className="opt">(read aloud by screen readers and used by search engines)</span></label>
            <input id="c-palt" value={c.photo_alt || ''} onChange={set('photo_alt')} maxLength={200} placeholder="Describe what the photo shows" />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ca-ft">Tag on the photo <span className="opt">(top right, optional)</span></label>
              <input id="ca-ft" value={c.float_tag} onChange={set('float_tag')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ca-bt">Tag under the photo <span className="opt">(yellow, optional)</span></label>
              <input id="ca-bt" value={c.bottom_tag} onChange={set('bottom_tag')} maxLength={40} />
            </div>
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : `Save ${CLASSES[cls]} banner`}</button>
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
