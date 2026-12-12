import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, ImageIcon, BookIcon, PlusIcon, AlertIcon, HomeIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

export default function AboutCta() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-cta.php').then((r) => { if (!cancelled && r.cta) setF(r.cta) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-cta.php', { ...f, photo: f.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Admissions Banner saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · Admissions Banner</h1>
        <p>The orange-pink banner near the bottom of the About Us page. The phone and email under the buttons come from the Header settings.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Show this section" sub="Switch it off to hide the banner from the About Us page." />
          <label className="switch-row">
            <span>Show on the About Us page<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={HomeIcon} color="pink" title="Text" sub="The small badge, the big heading and a short paragraph." />
          <div className="fld">
            <label htmlFor="ct-b">Small badge</label>
            <input id="ct-b" value={f.badge} onChange={set('badge')} maxLength={50} />
          </div>
          <div className="fld">
            <label htmlFor="ct-h">Heading</label>
            <input id="ct-h" value={f.heading} onChange={set('heading')} maxLength={100} />
          </div>
          <div className="fld">
            <label htmlFor="ct-t">Short text</label>
            <textarea id="ct-t" rows={2} value={f.text} onChange={set('text')} maxLength={260} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="purple" title="Buttons" sub="Leave the text empty to hide a button." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="ct-b1t">Button 1 text</label>
              <input id="ct-b1t" value={f.btn1_text} onChange={set('btn1_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ct-b1u">Button 1 link</label>
              <input id="ct-b1u" value={f.btn1_url} onChange={set('btn1_url')} placeholder="/#enquiry" />
            </div>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ct-b2t">Button 2 text</label>
              <input id="ct-b2t" value={f.btn2_text} onChange={set('btn2_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ct-b2u">Button 2 link</label>
              <input id="ct-b2u" value={f.btn2_url} onChange={set('btn2_url')} placeholder="/courses" />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 3 }}>
          <SectionHead icon={ImageIcon} color="green" title="Child photo" sub="Best with a child cut out on a transparent background, shown on the right." />
          <div className="ap-photo">
            {f.photo ? <img src={f.photo.url} alt="" /> : <div className="ap-none"><ImageIcon /> No photo chosen</div>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking(true)}>{f.photo ? 'Change photo' : <><PlusIcon /> Choose photo</>}</button>
            </div>
          </div>
          <div className="fld">
            <label htmlFor="act-palt">Photo description <span className="opt">(read aloud by screen readers and used by search engines)</span></label>
            <input id="act-palt" value={f.photo_alt || ''} onChange={set('photo_alt')} maxLength={200} placeholder="Describe what the photo shows" />
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Admissions Banner'}</button>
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
          onAdd={(im) => setF((cur) => ({ ...cur, photo: { file: im.file, url: im.url } }))}
        />
      )}
    </>
  )
}
