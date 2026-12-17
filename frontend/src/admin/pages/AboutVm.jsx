import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, ImageIcon, BookIcon, PlusIcon, AlertIcon, HomeIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

export default function AboutVm() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [picking, setPicking] = useState('')
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-vm.php').then((r) => { if (!cancelled && r.vm) setF(r.vm) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-vm.php', { ...f, vision_photo: f.vision_photo?.file || '', mission_photo: f.mission_photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Vision & Mission saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · Our Vision & Our Mission</h1>
        <p>Two cards side by side, just below Our Leadership.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Show this section" sub="Switch it off to hide the section from the About Us page." />
          <label className="switch-row">
            <span>Show on the About Us page<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="orange" title="Our Vision" sub="The left card." />
          <div className="fld">
            <label htmlFor="vm-vt">Title</label>
            <input id="vm-vt" value={f.vision_title} onChange={set('vision_title')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="vm-vx">Text</label>
            <textarea id="vm-vx" rows={4} value={f.vision_text} onChange={set('vision_text')} maxLength={400} />
          </div>
          <div className="ap-photo">
            {f.vision_photo ? <img src={f.vision_photo.url} alt="" /> : <div className="ap-none"><ImageIcon /> No picture chosen</div>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking('vision')}>{f.vision_photo ? 'Change picture' : <><PlusIcon /> Choose picture</>}</button>
              {f.vision_photo && <button type="button" className="btn-sm" onClick={() => setF({ ...f, vision_photo: null })}>Remove</button>}
            </div>
          </div>
          <div className="fld">
            <label htmlFor="vm-va">Picture description <span className="opt">(read aloud by screen readers)</span></label>
            <input id="vm-va" value={f.vision_alt || ''} onChange={set('vision_alt')} maxLength={200} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="pink" title="Our Mission" sub="The right card." />
          <div className="fld">
            <label htmlFor="vm-mt">Title</label>
            <input id="vm-mt" value={f.mission_title} onChange={set('mission_title')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="vm-mx">Text</label>
            <textarea id="vm-mx" rows={4} value={f.mission_text} onChange={set('mission_text')} maxLength={400} />
          </div>
          <div className="ap-photo">
            {f.mission_photo ? <img src={f.mission_photo.url} alt="" /> : <div className="ap-none"><ImageIcon /> No picture chosen</div>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking('mission')}>{f.mission_photo ? 'Change picture' : <><PlusIcon /> Choose picture</>}</button>
              {f.mission_photo && <button type="button" className="btn-sm" onClick={() => setF({ ...f, mission_photo: null })}>Remove</button>}
            </div>
          </div>
          <div className="fld">
            <label htmlFor="vm-ma">Picture description <span className="opt">(read aloud by screen readers)</span></label>
            <input id="vm-ma" value={f.mission_alt || ''} onChange={set('mission_alt')} maxLength={200} />
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Vision & Mission'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {picking && (
        <ImagePicker
          picked={f[`${picking}_photo`] ? [f[`${picking}_photo`].file] : []}
          room={1}
          max={1}
          single
          onClose={() => setPicking('')}
          onAdd={(im) => setF((cur) => ({ ...cur, [`${picking}_photo`]: { file: im.file, url: im.url } }))}
        />
      )}
    </>
  )
}
