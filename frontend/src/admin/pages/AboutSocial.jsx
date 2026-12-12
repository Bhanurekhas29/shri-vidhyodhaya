import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, ImageIcon, BookIcon, PlusIcon, AlertIcon, HomeIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import TagInput from '../components/TagInput.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

export default function AboutSocial() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-social.php').then((r) => { if (!cancelled && r.social) setF(r.social) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-social.php', { ...f, photo: f.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Campus Stories saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · Campus Stories & Social</h1>
        <p>Text, hashtags and buttons on one side and an Instagram reel card on the other.</p>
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
          <SectionHead icon={HomeIcon} color="pink" title="Text" sub="The heading and a short line above the reel card." />
          <div className="fld">
            <label htmlFor="so-l">Label <span className="opt">(small pill)</span></label>
            <input id="so-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="so-h">Heading</label>
            <input id="so-h" value={f.heading} onChange={set('heading')} maxLength={100} />
          </div>
          <div className="fld">
            <label htmlFor="so-t">Short text</label>
            <textarea id="so-t" rows={2} value={f.text} onChange={set('text')} maxLength={260} />
          </div>
          <TagInput id="so-tags" label="Hashtags (press Enter to add, no # needed)" tags={f.hashtags} onChange={(hashtags) => setF({ ...f, hashtags })} max={6} placeholder="e.g. JoyfulLearning" />
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="purple" title="Buttons" sub="Leave the text empty to hide a button." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="so-b1t">Button 1 text</label>
              <input id="so-b1t" value={f.btn1_text} onChange={set('btn1_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="so-b1u">Button 1 link</label>
              <input id="so-b1u" value={f.btn1_url} onChange={set('btn1_url')} placeholder="https://www.instagram.com/yourschool" />
            </div>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="so-b2t">Button 2 text</label>
              <input id="so-b2t" value={f.btn2_text} onChange={set('btn2_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="so-b2u">Button 2 link</label>
              <input id="so-b2u" value={f.btn2_url} onChange={set('btn2_url')} placeholder="/#enquiry or https://..." />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 3 }}>
          <SectionHead icon={ImageIcon} color="green" title="Reel card" sub="A photo with a play button. It opens the reel link when clicked." />
          <div className="ap-photo">
            {f.photo ? <img src={f.photo.url} alt="" /> : <div className="ap-none"><ImageIcon /> No photo chosen</div>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking(true)}>{f.photo ? 'Change photo' : <><PlusIcon /> Choose photo</>}</button>
            </div>
          </div>
          <div className="fld">
            <label htmlFor="aso-palt">Photo description <span className="opt">(read aloud by screen readers and used by search engines)</span></label>
            <input id="aso-palt" value={f.photo_alt || ''} onChange={set('photo_alt')} maxLength={200} placeholder="Describe what the photo shows" />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="so-hd">Instagram name</label>
              <input id="so-hd" value={f.handle} onChange={set('handle')} maxLength={40} placeholder="@yourschool" />
            </div>
            <div className="fld">
              <label htmlFor="so-ru">Reel link <span className="opt">(https://…, optional)</span></label>
              <input id="so-ru" value={f.reel_url} onChange={set('reel_url')} placeholder="https://www.instagram.com/reel/..." />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="so-hn">Channel line <span className="opt">(under the Instagram name)</span></label>
            <input id="so-hn" value={f.handle_note} onChange={set('handle_note')} maxLength={80} />
          </div>
          <div className="fld">
            <label htmlFor="so-bd">Description <span className="opt">(next to the reel)</span></label>
            <textarea id="so-bd" rows={3} value={f.body} onChange={set('body')} maxLength={400} />
          </div>
          <div className="fld">
            <label htmlFor="so-c">Caption</label>
            <input id="so-c" value={f.caption} onChange={set('caption')} maxLength={120} />
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Campus Stories'}</button>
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
