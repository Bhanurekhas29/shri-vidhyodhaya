import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, AlertIcon, LinkIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

export default function HomeAdmission() {
  const [f, setF] = useState(null)
  const [lines, setLines] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-admission.php').then((r) => {
      if (cancelled || !r.admission) return
      setF(r.admission)
      setLines(r.admission.features.join('\n'))
    })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const features = lines.split('\n').map((l) => l.trim()).filter(Boolean)
    const res = await post('/admin/home-admission.php', { ...f, features, photo: f.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Admissions banner saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Admissions Open</h1>
        <p>The red “Give Them the Best Start” banner with the child’s photo and the two buttons.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="pink" title="Text" sub="The label, the title, a short text and the tick lines." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="ad-l">Label <span className="opt">(white pill, optional)</span></label>
            <input id="ad-l" value={f.label} onChange={set('label')} maxLength={30} />
          </div>
          <div className="fld">
            <label htmlFor="ad-h">Title</label>
            <input id="ad-h" value={f.heading} onChange={set('heading')} maxLength={80} />
            <span className="hint"><InfoIcon /> Words between *stars* are yellow, like *Best Start.*</span>
          </div>
          <div className="fld">
            <label htmlFor="ad-t">Short text</label>
            <textarea id="ad-t" rows={3} value={f.text} onChange={set('text')} maxLength={220} />
          </div>
          <div className="fld">
            <label htmlFor="ad-f">Tick lines <span className="opt">(one per line, up to 6)</span></label>
            <textarea id="ad-f" rows={4} value={lines} onChange={(e) => setLines(e.target.value)} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={LinkIcon} color="orange" title="Buttons" sub="The yellow button and the white outlined button. Leave the link empty to hide a button." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="ad-b1">Yellow button text</label>
              <input id="ad-b1" value={f.btn1_text} onChange={set('btn1_text')} maxLength={25} />
            </div>
            <div className="fld">
              <label htmlFor="ad-u1">Yellow button link</label>
              <input id="ad-u1" value={f.btn1_url} onChange={set('btn1_url')} placeholder="/#enquiry or https://..." />
            </div>
            <div className="fld">
              <label htmlFor="ad-b2">Outlined button text</label>
              <input id="ad-b2" value={f.btn2_text} onChange={set('btn2_text')} maxLength={25} />
            </div>
            <div className="fld">
              <label htmlFor="ad-u2">Outlined button link</label>
              <input id="ad-u2" value={f.btn2_url} onChange={set('btn2_url')} placeholder="/about or https://..." />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={ImageIcon} color="purple" title="Photo" sub="A child photo with a plain background works best." />
          <div className="ap-photo">
            {f.photo ? <img src={f.photo.url} alt="" /> : <span className="ap-none"><ImageIcon /> No photo</span>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking(true)}>{f.photo ? 'Change photo' : 'Choose photo'}</button>
              {f.photo && <button type="button" className="btn-sm" onClick={() => setF({ ...f, photo: null })}>Remove</button>}
            </div>
          </div>
          <div className="fld">
            <label htmlFor="ad-alt">Photo description (alt text) <span className="opt">(for Google and screen readers)</span></label>
            <textarea id="ad-alt" rows={2} value={f.photo_alt || ''} onChange={set('photo_alt')} maxLength={200} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ad-ft">Tag on the photo <span className="opt">(top right, optional)</span></label>
              <input id="ad-ft" value={f.float_tag} onChange={set('float_tag')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ad-bt">Tag under the photo <span className="opt">(yellow, optional)</span></label>
              <input id="ad-bt" value={f.bottom_tag} onChange={set('bottom_tag')} maxLength={40} />
            </div>
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Admissions banner'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {picking && (
        <ImagePicker
          picked={f.photo ? [f.photo.file] : []}
          room={1}
          max={1}
          single
          onClose={() => setPicking(false)}
          onAdd={(im) => setF({ ...f, photo: { file: im.file, url: im.url } })}
        />
      )}
    </>
  )
}
