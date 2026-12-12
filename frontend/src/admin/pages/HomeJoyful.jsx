import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, AlertIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

export default function HomeJoyful() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-joyful.php').then((r) => { if (!cancelled && r.joyful) setF(r.joyful) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/home-joyful.php', { ...f, photo: f.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Joyful section saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Joyful Beginnings</h1>
        <p>The closing “Happy Children, Bright Futures” section with the round photo and the gallery button.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="pink" title="Heading and text" sub="The small label, the title, a short text and the button." />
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
            <input id="ab-h" value={f.heading} onChange={set('heading')} maxLength={70} />
            <span className="hint"><InfoIcon /> Words between *stars* are pink, like *Bright Futures!*</span>
          </div>
          <div className="fld">
            <label htmlFor="ab-t">Short text</label>
            <textarea id="ab-t" rows={3} value={f.text} onChange={set('text')} maxLength={200} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ab-bt">Button text</label>
              <input id="ab-bt" value={f.btn_text} onChange={set('btn_text')} maxLength={25} />
            </div>
            <div className="fld">
              <label htmlFor="ab-bu">Button link <span className="opt">(empty hides the button)</span></label>
              <input id="ab-bu" value={f.btn_url} onChange={set('btn_url')} placeholder="/gallery or https://..." />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={ImageIcon} color="orange" title="Photo and picture" sub="The round photo in the middle with the green flower ring." />
          <div className="ap-photo">
            {f.photo ? <img src={f.photo.url} alt="" /> : <span className="ap-none"><ImageIcon /> No photo</span>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking(true)}>{f.photo ? 'Change photo' : 'Choose photo'}</button>
              {f.photo && <button type="button" className="btn-sm" onClick={() => setF({ ...f, photo: null })}>Remove</button>}
            </div>
          </div>
          <div className="fld">
            <label htmlFor="jy-alt">Photo description (alt text) <span className="opt">(for Google and screen readers)</span></label>
            <textarea id="jy-alt" rows={2} value={f.photo_alt || ''} onChange={set('photo_alt')} maxLength={200} />
          </div>
          <label className="switch-row">
            <span>Show the windmill picture<small>The little drawing on the right side (sun, trees and windmill).</small></span>
            <input type="checkbox" className="switch" checked={f.show_scene} onChange={(e) => setF({ ...f, show_scene: e.target.checked })} />
          </label>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Joyful section'}</button>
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
