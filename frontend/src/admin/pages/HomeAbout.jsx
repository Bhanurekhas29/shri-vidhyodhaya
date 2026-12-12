import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, AlertIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

export default function HomeAbout() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-about.php').then((r) => { if (!cancelled && r.about) setF(r.about) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/home-about.php', { ...f, photo: f.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('About section saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · About Our School</h1>
        <p>The “Welcome to Shri Vidhyodhaya” block with the photo and the “More About Us” button.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="purple" title="Heading and text" sub="The small label, the title and two short paragraphs." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="ab-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="ab-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="ab-h">Title</label>
            <input id="ab-h" value={f.heading} onChange={set('heading')} maxLength={80} />
            <span className="hint"><InfoIcon /> Words between *stars* are pink, like *Shri Vidhyodhaya*</span>
          </div>
          <div className="fld">
            <label htmlFor="ab-t1">First paragraph</label>
            <textarea id="ab-t1" rows={4} value={f.text1} onChange={set('text1')} maxLength={360} />
            <span className="hint">{f.text1.length}/360</span>
          </div>
          <div className="fld">
            <label htmlFor="ab-t2">Second paragraph <span className="opt">(optional)</span></label>
            <textarea id="ab-t2" rows={3} value={f.text2} onChange={set('text2')} maxLength={360} />
            <span className="hint">{f.text2.length}/360</span>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={ImageIcon} color="orange" title="Photo and button" sub="The round photo with a yellow badge, and the pink button below the text." />
          <div className="ap-photo">
            {f.photo ? <img src={f.photo.url} alt="" /> : <span className="ap-none"><ImageIcon /> No photo</span>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking(true)}>{f.photo ? 'Change photo' : 'Choose photo'}</button>
              {f.photo && <button type="button" className="btn-sm" onClick={() => setF({ ...f, photo: null })}>Remove</button>}
            </div>
          </div>
          <div className="fld">
            <label htmlFor="ab-alt">Photo description (alt text) <span className="opt">(for Google and screen readers)</span></label>
            <textarea id="ab-alt" rows={2} value={f.photo_alt || ''} onChange={set('photo_alt')} maxLength={200} />
          </div>
          <div className="fld">
            <label htmlFor="ab-b">Badge on the photo <span className="opt">(yellow tag, optional)</span></label>
            <input id="ab-b" value={f.badge} onChange={set('badge')} maxLength={25} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ab-bt">Button text</label>
              <input id="ab-bt" value={f.btn_text} onChange={set('btn_text')} maxLength={25} />
            </div>
            <div className="fld">
              <label htmlFor="ab-bu">Button link <span className="opt">(empty hides the button)</span></label>
              <input id="ab-bu" value={f.btn_url} onChange={set('btn_url')} placeholder="/about or https://..." />
            </div>
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save About section'}</button>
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
