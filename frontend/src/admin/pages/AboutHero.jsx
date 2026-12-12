import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, ImageIcon, SendIcon, BookIcon, PlusIcon, TrashIcon, AlertIcon, HomeIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import TagInput from '../components/TagInput.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

// Picture box with choose / change / remove buttons
function PicBox({ pic, onPick, onRemove, optional }) {
  return (
    <div className="ap-photo">
      {pic ? <img src={pic.url} alt="" /> : <div className="ap-none"><ImageIcon /> No picture chosen</div>}
      <div className="ap-btns">
        <button type="button" className="btn-sm" onClick={onPick}>{pic ? 'Change picture' : <><PlusIcon /> Choose picture</>}</button>
        {pic && optional && <button type="button" className="btn-sm remove" onClick={onRemove}><TrashIcon /> Remove</button>}
      </div>
    </div>
  )
}

export default function AboutHero() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState('') // 'photo' | 'rocket' | ''
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-hero.php').then((r) => { if (!cancelled && r.hero) setF(r.hero) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-hero.php', { ...f, photo: f.photo?.file || '', rocket: f.rocket?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Hero saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · Hero</h1>
        <p>The first section of the About Us page: welcome text, heading, buttons and the child picture.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={HomeIcon} color="pink" title="Text" sub="Welcome line, two small tags, the heading and a paragraph." />
          <div className="fld">
            <label htmlFor="ah-w">Welcome line <span className="opt">(small pill above the heading)</span></label>
            <input id="ah-w" value={f.welcome} onChange={set('welcome')} maxLength={50} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ah-p1">First tag <span className="opt">(blue)</span></label>
              <input id="ah-p1" value={f.pill1} onChange={set('pill1')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ah-p2">Second tag <span className="opt">(orange)</span></label>
              <input id="ah-p2" value={f.pill2} onChange={set('pill2')} maxLength={30} />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="ah-h">Heading</label>
            <textarea id="ah-h" rows={2} value={f.heading} onChange={set('heading')} maxLength={120} />
            <span className="hint"><InfoIcon /> Put *stars* around words to colour them pink, like *Young Mind Shines.*</span>
          </div>
          <div className="fld">
            <label htmlFor="ah-x">Paragraph</label>
            <textarea id="ah-x" rows={5} value={f.text} onChange={set('text')} maxLength={500} />
            <span className="hint">{f.text.length}/500</span>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={SendIcon} color="blue" title="Buttons" sub="Leave the text empty to hide a button." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="ah-b1">Button 1 text <span className="opt">(filled)</span></label>
              <input id="ah-b1" value={f.btn1_text} onChange={set('btn1_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ah-u1">Button 1 link</label>
              <input id="ah-u1" value={f.btn1_url} onChange={set('btn1_url')} placeholder="/#enquiry or https://..." />
            </div>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ah-b2">Button 2 text <span className="opt">(outlined)</span></label>
              <input id="ah-b2" value={f.btn2_text} onChange={set('btn2_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ah-u2">Button 2 link</label>
              <input id="ah-u2" value={f.btn2_url} onChange={set('btn2_url')} placeholder="#our-story" />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="green" title="Highlights" sub="Small chips with a coloured dot under the buttons." />
          <TagInput id="ah-chips" label="Highlights (press Enter to add)" tags={f.chips} onChange={(chips) => setF({ ...f, chips })} max={4} placeholder="e.g. Nurturing Care" />
        </section>

        <section className="set-card" style={{ '--i': 3 }}>
          <SectionHead icon={ImageIcon} color="orange" title="Pictures" sub="A child picture with a transparent background works best." />
          <div className="fld"><label>Child picture</label></div>
          <PicBox pic={f.photo} onPick={() => setPicking('photo')} />
          <div className="fld">
            <label htmlFor="ah-palt">Photo description <span className="opt">(read aloud by screen readers and used by search engines)</span></label>
            <input id="ah-palt" value={f.photo_alt || ''} onChange={set('photo_alt')} maxLength={200} placeholder="Describe what the photo shows" />
          </div>
          <div className="fld" style={{ marginTop: 18 }}><label>Floating picture <span className="opt">(optional, the small rocket)</span></label></div>
          <PicBox pic={f.rocket} optional onPick={() => setPicking('rocket')} onRemove={() => setF({ ...f, rocket: null })} />
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save hero'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {picking && (
        <ImagePicker
          picked={f[picking] ? [f[picking].file] : []}
          room={1}
          max={1}
          single
          onClose={() => setPicking('')}
          onAdd={(im) => setF((cur) => ({ ...cur, [picking]: { file: im.file, url: im.url } }))}
        />
      )}
    </>
  )
}
