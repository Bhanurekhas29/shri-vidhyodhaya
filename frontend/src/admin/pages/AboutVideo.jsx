import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, ImageIcon, PlayIcon, PlusIcon, TrashIcon, AlertIcon, HomeIcon, ArrowUpIcon, ArrowDownIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import VideoSource from '../components/VideoSource.jsx'
import { STEMP_COLORS } from '../../components/about/stemColors.js'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'
import '../styles/footer-settings.css'

const MAX = 6

export default function AboutVideo() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [pickFor, setPickFor] = useState(null) // 'main' | index
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-video.php').then((r) => { if (!cancelled && r.video) setF(r.video) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const setMain = (patch) => setF({ ...f, main: { ...f.main, ...patch } })
  const edit = (i, patch) => setF({ ...f, videos: f.videos.map((v, n) => (n === i ? { ...v, ...patch } : v)) })
  const move = (i, d) => {
    const list = [...f.videos]
    ;[list[i], list[i + d]] = [list[i + d], list[i]]
    setF({ ...f, videos: list })
  }
  const flat = (p) => ({ ...p, photo: p.photo?.file || '', video: p.video?.file || '' })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-video.php', { ...f, main: flat(f.main), videos: f.videos.map(flat) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Video section saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  const picked = pickFor === 'main' ? f.main.photo : f.videos[pickFor]?.photo
  const onPicked = (im) => {
    const photo = { file: im.file, url: im.url }
    if (pickFor === 'main') setMain({ photo })
    else edit(pickFor, { photo })
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · See the Magic of Learning</h1>
        <p>A heading, one big featured video and a row of smaller videos.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Heading" sub="The pink pill, the title and a short paragraph." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="av2-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="av2-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="av2-h">Title</label>
            <input id="av2-h" value={f.heading} onChange={set('heading')} maxLength={90} />
            <span className="hint"><InfoIcon /> Put *stars* around words to colour them pink, like *Magic of Learning*</span>
          </div>
          <div className="fld">
            <label htmlFor="av2-t">Short text</label>
            <textarea id="av2-t" rows={3} value={f.text} onChange={set('text')} maxLength={300} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={PlayIcon} color="pink" title="Featured video" sub="The big video card with the play button." />
          <div className="av-body">
            <div className="av-photo">
              {f.main.photo ? <img src={f.main.photo.url} alt="" /> : <span><ImageIcon /> No photo</span>}
              <button type="button" className="btn-sm" onClick={() => setPickFor('main')}>{f.main.photo ? 'Change photo' : 'Choose photo'}</button>
            </div>
            <div className="av-fields">
              <div className="fld">
                <label htmlFor="av2-malt">Photo description <span className="opt">(for screen readers and search)</span></label>
                <input id="av2-malt" value={f.main.alt || ''} onChange={(e) => setMain({ alt: e.target.value })} maxLength={200} placeholder="Describe what the photo shows" />
              </div>
              <div className="row2">
                <div className="fld">
                  <label htmlFor="av2-mb">Badge <span className="opt">(dark pill, top left)</span></label>
                  <input id="av2-mb" value={f.main.badge} onChange={(e) => setMain({ badge: e.target.value })} maxLength={30} />
                </div>
                <div className="fld">
                  <label htmlFor="av2-md">Video length <span className="opt">(bottom right)</span></label>
                  <input id="av2-md" value={f.main.duration} onChange={(e) => setMain({ duration: e.target.value })} maxLength={15} />
                </div>
              </div>
              <div className="fld">
                <label htmlFor="av2-me">Small heading <span className="opt">(yellow, above the title)</span></label>
                <input id="av2-me" value={f.main.eyebrow} onChange={(e) => setMain({ eyebrow: e.target.value })} maxLength={40} />
              </div>
              <div className="fld">
                <label htmlFor="av2-mt">Title</label>
                <input id="av2-mt" value={f.main.title} onChange={(e) => setMain({ title: e.target.value })} maxLength={70} />
              </div>
              <div className="fld">
                <label htmlFor="av2-mx">Text</label>
                <textarea id="av2-mx" rows={2} value={f.main.text} onChange={(e) => setMain({ text: e.target.value })} maxLength={200} />
              </div>
              <VideoSource id="av2-mu" item={f.main} onChange={setMain} />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={PlayIcon} color="blue" title="More videos" sub={`Up to ${MAX} smaller cards under the big video. Use the arrows to change their order.`} />
          <div className="av-cards">
            {f.videos.map((v, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{v.title || 'New video'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.videos.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, videos: f.videos.filter((_, n) => n !== i) })} aria-label="Remove video"><TrashIcon /></button>
                  </div>
                </div>
                <div className="av-body">
                  <div className="av-photo">
                    {v.photo ? <img src={v.photo.url} alt="" /> : <span><ImageIcon /> No photo</span>}
                    <button type="button" className="btn-sm" onClick={() => setPickFor(i)}>{v.photo ? 'Change photo' : 'Choose photo'}</button>
                  </div>
                  <div className="av-fields">
                    <div className="fld">
                      <label htmlFor={`av2-alt${i}`}>Photo description <span className="opt">(for screen readers and search)</span></label>
                      <input id={`av2-alt${i}`} value={v.alt || ''} onChange={(e) => edit(i, { alt: e.target.value })} maxLength={200} placeholder="Describe what the photo shows" />
                    </div>
                    <div className="row2">
                      <div className="fld">
                        <label htmlFor={`av2-vt${i}`}>Tag <span className="opt">(coloured, on the photo)</span></label>
                        <input id={`av2-vt${i}`} value={v.tag} onChange={(e) => edit(i, { tag: e.target.value })} maxLength={30} />
                      </div>
                      <div className="fld">
                        <label htmlFor={`av2-vi${i}`}>Title</label>
                        <input id={`av2-vi${i}`} value={v.title} onChange={(e) => edit(i, { title: e.target.value })} maxLength={60} />
                      </div>
                    </div>
                    <div className="fld">
                      <label htmlFor={`av2-vx${i}`}>Text</label>
                      <textarea id={`av2-vx${i}`} rows={3} value={v.text} onChange={(e) => edit(i, { text: e.target.value })} maxLength={140} />
                    </div>
                    <VideoSource id={`av2-vu${i}`} item={v} onChange={(patch) => edit(i, patch)} />
                  </div>
                </div>
                <div className="av-pick">
                  <div>
                    <span className="av-lbl">Colour</span>
                    <div className="av-swatches">
                      {Object.entries(STEMP_COLORS).map(([k, c]) => (
                        <button type="button" key={k} className={v.color === k ? 'on' : ''} style={{ background: c.swatch }} onClick={() => edit(i, { color: k })} aria-label={c.label} aria-pressed={v.color === k} title={c.label} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {f.videos.length < MAX && <button type="button" className="fs-add" onClick={() => setF({ ...f, videos: [...f.videos, { color: 'blue', photo: null, url: '', video: null, tag: '', title: '', text: '' }] })}><PlusIcon /> Add video</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save video section'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {pickFor !== null && (
        <ImagePicker picked={picked ? [picked.file] : []} room={1} max={1} single onClose={() => setPickFor(null)} onAdd={onPicked} />
      )}
    </>
  )
}
