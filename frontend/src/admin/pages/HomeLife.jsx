import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, PlayIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import VideoSource from '../components/VideoSource.jsx'
import { LIFE_THEMES } from '../../components/home/lifeThemes.js'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'

const MAX = 6

export default function HomeLife() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [pickFor, setPickFor] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-life.php').then((r) => { if (!cancelled && r.life) setF(r.life) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const edit = (i, patch) => setF({ ...f, videos: f.videos.map((c, n) => (n === i ? { ...c, ...patch } : c)) })
  const text = (i, key, max, label, rows) => (
    <div className="fld">
      <label htmlFor={`lf-${key}${i}`}>{label}</label>
      {rows
        ? <textarea id={`lf-${key}${i}`} rows={rows} value={f.videos[i][key] ?? ''} onChange={(e) => edit(i, { [key]: e.target.value })} maxLength={max} />
        : <input id={`lf-${key}${i}`} value={f.videos[i][key] ?? ''} onChange={(e) => edit(i, { [key]: e.target.value })} maxLength={max} />}
    </div>
  )
  const move = (i, d) => {
    const videos = [...f.videos]
    ;[videos[i], videos[i + d]] = [videos[i + d], videos[i]]
    setF({ ...f, videos })
  }
  const add = () => setF({ ...f, videos: [...f.videos, { theme: 'pink', category: '', title: '', text: '', headline: '', detail: '', tag: '', photo: null, url: '', video: null }] })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/home-life.php', { ...f, videos: f.videos.map((c) => ({ ...c, photo: c.photo?.file || '', video: c.video?.file || '' })) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Videos section saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Life at Shri Vidhyodhaya</h1>
        <p>The “Experience the Moments That Make Us Shine” video section.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="pink" title="Heading" sub="The small label, the title and a short line." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="lf-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="lf-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="lf-h">Title</label>
            <input id="lf-h" value={f.heading} onChange={set('heading')} maxLength={90} />
            <span className="hint"><InfoIcon /> Words between *stars* are pink, like *Shine!*</span>
          </div>
          <div className="fld">
            <label htmlFor="lf-t">Short text</label>
            <textarea id="lf-t" rows={3} value={f.text} onChange={set('text')} maxLength={220} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={PlayIcon} color="orange" title="Videos" sub={`Up to ${MAX} videos. The first one is shown big; visitors click the others to switch.`} />
          <div className="av-cards">
            {f.videos.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{c.title || 'New video'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.videos.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, videos: f.videos.filter((_, n) => n !== i) })} aria-label="Remove video"><TrashIcon /></button>
                  </div>
                </div>
                <div className="av-body">
                  <div className="av-photo">
                    {c.photo ? <img src={c.photo.url} alt="" /> : <span><ImageIcon /> No thumbnail</span>}
                    <button type="button" className="btn-sm" onClick={() => setPickFor(i)}>{c.photo ? 'Change thumbnail' : 'Choose thumbnail'}</button>
                  </div>
                  <div className="av-fields">
                    <VideoSource id={`lf-url${i}`} item={c} onChange={(patch) => edit(i, patch)} />
                    <div className="row2">
                      {text(i, 'category', 30, 'Small heading (on the small card)')}
                      {text(i, 'title', 40, 'Title (on the small card)')}
                    </div>
                    {text(i, 'text', 100, 'Short text (on the small card)', 2)}
                    {text(i, 'headline', 70, 'Big title (below the big video)')}
                    {text(i, 'detail', 140, 'Big text (below the big video)', 2)}
                    {text(i, 'tag', 20, 'Tag (yellow pill on the right)')}
                    {text(i, 'alt', 200, 'Photo description (alt text, for Google and screen readers)', 2)}
                  </div>
                </div>
                <div className="av-pick">
                  <div>
                    <span className="av-lbl">Colour</span>
                    <div className="av-swatches">
                      {Object.entries(LIFE_THEMES).map(([k, v]) => (
                        <button type="button" key={k} className={c.theme === k ? 'on' : ''} style={{ background: v.swatch }} onClick={() => edit(i, { theme: k })} aria-label={v.label} aria-pressed={c.theme === k} title={v.label} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {f.videos.length < MAX && <button type="button" className="fs-add" onClick={add}><PlusIcon /> Add video</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Life section'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {pickFor !== null && (
        <ImagePicker
          picked={f.videos[pickFor]?.photo ? [f.videos[pickFor].photo.file] : []}
          room={1}
          max={1}
          single
          onClose={() => setPickFor(null)}
          onAdd={(im) => edit(pickFor, { photo: { file: im.file, url: im.url } })}
        />
      )}
    </>
  )
}
