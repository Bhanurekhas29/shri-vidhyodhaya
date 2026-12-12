import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, ImageIcon, BookIcon, PlusIcon, TrashIcon, AlertIcon, HomeIcon, ArrowUpIcon, ArrowDownIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

export default function AboutStory() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-story.php').then((r) => { if (!cancelled && r.story) setF(r.story) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const setPara = (i, v) => setF({ ...f, paragraphs: f.paragraphs.map((p, n) => (n === i ? v : p)) })
  const movePara = (i, d) => {
    const list = [...f.paragraphs]
    const j = i + d
    if (j < 0 || j >= list.length) return
    ;[list[i], list[j]] = [list[j], list[i]]
    setF({ ...f, paragraphs: list })
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-story.php', { ...f, photo: f.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Our Story saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · Our Story</h1>
        <p>The story of the school with a photo and a small badge, right after the hero.</p>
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
          <SectionHead icon={HomeIcon} color="pink" title="Heading" sub="Small green label, a bold line and a pink line." />
          <div className="fld">
            <label htmlFor="as-l">Label <span className="opt">(green pill)</span></label>
            <input id="as-l" value={f.label} onChange={set('label')} maxLength={30} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="as-h">Bold line</label>
              <input id="as-h" value={f.heading} onChange={set('heading')} maxLength={80} />
            </div>
            <div className="fld">
              <label htmlFor="as-t">Pink line <span className="opt">(optional)</span></label>
              <input id="as-t" value={f.tagline} onChange={set('tagline')} maxLength={100} />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="purple" title="Paragraphs" sub="1 to 4 paragraphs of the story." />
          {f.paragraphs.map((p, i) => (
            <div className="fld" key={i}>
              <label htmlFor={`as-p${i}`}>Paragraph {i + 1}</label>
              <textarea id={`as-p${i}`} rows={3} value={p} onChange={(e) => setPara(i, e.target.value)} maxLength={450} />
              <div className="ap-btns">
                <span className="hint">{p.length}/450</span>
                <button type="button" className="btn-sm" onClick={() => movePara(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                <button type="button" className="btn-sm" onClick={() => movePara(i, 1)} disabled={i === f.paragraphs.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                {f.paragraphs.length > 1 && <button type="button" className="btn-sm remove" onClick={() => setF({ ...f, paragraphs: f.paragraphs.filter((_, n) => n !== i) })}><TrashIcon /> Remove</button>}
              </div>
            </div>
          ))}
          {f.paragraphs.length < 4 && (
            <button type="button" className="btn-sm" onClick={() => setF({ ...f, paragraphs: [...f.paragraphs, ''] })}><PlusIcon /> Add paragraph</button>
          )}
        </section>

        <section className="set-card" style={{ '--i': 3 }}>
          <SectionHead icon={ImageIcon} color="green" title="Photo and badge" sub="The picture on the left with a small badge on its edge." />
          <div className="ap-photo">
            {f.photo ? <img src={f.photo.url} alt="" /> : <div className="ap-none"><ImageIcon /> No photo chosen</div>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking(true)}>{f.photo ? 'Change photo' : <><PlusIcon /> Choose photo</>}</button>
            </div>
          </div>
          <div className="fld">
            <label htmlFor="as-palt">Photo description <span className="opt">(read aloud by screen readers and used by search engines)</span></label>
            <input id="as-palt" value={f.photo_alt || ''} onChange={set('photo_alt')} maxLength={200} placeholder="Describe what the photo shows" />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="as-bl">Badge title <span className="opt">(green)</span></label>
              <input id="as-bl" value={f.badge_label} onChange={set('badge_label')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="as-bt">Badge text</label>
              <input id="as-bt" value={f.badge_text} onChange={set('badge_text')} maxLength={40} />
            </div>
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Our Story'}</button>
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
