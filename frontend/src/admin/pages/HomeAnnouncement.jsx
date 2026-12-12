import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, SendIcon, PhoneIcon, BookIcon, InfoIcon, TrashIcon, PlusIcon, AlertIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import TagInput from '../components/TagInput.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

export default function HomeAnnouncement() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-announcement.php').then((r) => { if (!cancelled && r.announcement) setF(r.announcement) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const flip = (key) => (e) => setF({ ...f, [key]: e.target.checked })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/home-announcement.php', { ...f, photo: f.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Announcement saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Announcement</h1>
        <p>A highlighted banner on the Home page for the current admission campaign or event.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Show the announcement" sub="Switch it off when no campaign is running. The section then disappears from the website." />
          <label className="switch-row">
            <span>Show on the Home page<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={flip('enabled')} />
          </label>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={HomeIcon} color="pink" title="Text" sub="Two small pills, the heading, a tagline and a paragraph." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="an-p1">First pill <span className="opt">(filled)</span></label>
              <input id="an-p1" value={f.pill1} onChange={set('pill1')} maxLength={60} />
            </div>
            <div className="fld">
              <label htmlFor="an-p2">Second pill <span className="opt">(outlined)</span></label>
              <input id="an-p2" value={f.pill2} onChange={set('pill2')} maxLength={40} />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="an-h">Heading</label>
            <textarea id="an-h" rows={2} value={f.heading} onChange={set('heading')} maxLength={120} />
            <span className="hint"><InfoIcon /> Put *stars* around words to colour them orange, like *Admissions Open!*</span>
          </div>
          <div className="fld">
            <label htmlFor="an-t">Tagline <span className="opt">(bold line under the heading)</span></label>
            <textarea id="an-t" rows={2} value={f.tagline} onChange={set('tagline')} maxLength={160} />
          </div>
          <div className="fld">
            <label htmlFor="an-x">Paragraph</label>
            <textarea id="an-x" rows={4} value={f.text} onChange={set('text')} maxLength={400} />
            <span className="hint">{f.text.length}/400</span>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="purple" title="Class tags" sub="Small coloured chips, for example the classes open for admission." />
          <TagInput id="an-tags" label="Tags (press Enter to add)" tags={f.tags} onChange={(tags) => setF({ ...f, tags })} max={6} placeholder="e.g. Pre-KG" />
        </section>

        <section className="set-card" style={{ '--i': 3 }}>
          <SectionHead icon={SendIcon} color="blue" title="Buttons" sub="The main button and the call button next to it." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="an-bt">Main button text <span className="opt">(empty hides it)</span></label>
              <input id="an-bt" value={f.btn_text} onChange={set('btn_text')} maxLength={40} />
            </div>
            <div className="fld">
              <label htmlFor="an-bu">Main button link</label>
              <input id="an-bu" value={f.btn_url} onChange={set('btn_url')} placeholder="/#enquiry or https://..." />
            </div>
          </div>
          <label className="switch-row">
            <span><PhoneIcon /> Show the call button<small>Opens the phone dialer on mobile.</small></span>
            <input type="checkbox" className="switch" checked={f.call_enabled} onChange={flip('call_enabled')} />
          </label>
          <div className={`row2 hs-fields ${f.call_enabled ? '' : 'off'}`}>
            <div className="fld">
              <label htmlFor="an-cl">Label</label>
              <input id="an-cl" value={f.call_label} onChange={set('call_label')} maxLength={20} />
            </div>
            <div className="fld">
              <label htmlFor="an-cp">Phone number</label>
              <input id="an-cp" value={f.call_phone} onChange={set('call_phone')} maxLength={20} inputMode="tel" />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 4 }}>
          <SectionHead icon={ImageIcon} color="pink" title="Photo" sub="The picture on the right, with a small caption on it." />
          <div className="ap-photo">
            {f.photo ? <img src={f.photo.url} alt="" /> : <div className="ap-none"><ImageIcon /> No photo chosen</div>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking(true)}>{f.photo ? 'Change photo' : <><PlusIcon /> Choose photo</>}</button>
              {f.photo && <button type="button" className="btn-sm remove" onClick={() => setF({ ...f, photo: null })}><TrashIcon /> Remove</button>}
            </div>
          </div>
          <div className="fld">
            <label htmlFor="an-alt">Photo description (alt text) <span className="opt">(for Google and screen readers)</span></label>
            <textarea id="an-alt" rows={2} value={f.photo_alt || ''} onChange={set('photo_alt')} maxLength={200} />
          </div>
          <div className="fld">
            <label htmlFor="an-pc">Photo caption <span className="opt">(optional)</span></label>
            <input id="an-pc" value={f.photo_caption} onChange={set('photo_caption')} maxLength={40} />
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save announcement'}</button>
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
