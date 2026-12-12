import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, SendIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, InfoIcon } from '../components/Icons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/modal.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import { COURSE_ICONS } from '../../components/courses/courseIcons.jsx'
import { neonOf } from '../../components/home/heroChips.js'
import '../styles/home-advantages.css'
import '../styles/footer-settings.css'

const MIN = 3
const MAX = 5
const MAX_CHIPS = 4

export default function HomeHero() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-hero.php').then((r) => { if (!cancelled && r.hero) setF(r.hero) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const flip = (key) => (e) => setF({ ...f, [key]: e.target.checked })
  const files = f.images.map((i) => i.file)
  const editChip = (i, patch) => setF({ ...f, chips: f.chips.map((c, n) => (n === i ? { ...c, ...patch } : c)) })
  const move = (i, d) => {
    const list = [...f.images]
    ;[list[i], list[i + d]] = [list[i + d], list[i]]
    setF({ ...f, images: list })
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    if (f.images.length < MIN) return setError(`Choose at least ${MIN} images for the carousel`)
    setSaving(true)
    const res = await post('/admin/home-hero.php', { ...f, images: files })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Hero saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Hero</h1>
        <p>The big top section of the Home page with the picture carousel.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={ImageIcon} color="purple" title="Carousel images" sub={`Choose ${MIN} to ${MAX} pictures. They change on their own, with no dots or arrows.`} />
          <div className="hh-slides">
            {f.images.map((im, i) => (
              <div className="hh-slide" key={im.file}>
                <span className="hs-num">{i + 1}</span>
                <img src={im.url} alt="" />
                <div className="fld" style={{ padding: '8px 10px 10px' }}>
                  <label htmlFor={`hh-alt${i}`}>Image description (alt text)</label>
                  <textarea id={`hh-alt${i}`} rows={3} maxLength={200} value={f.alts?.[im.file] || ''} onChange={(e) => setF({ ...f, alts: { ...(Array.isArray(f.alts) ? {} : f.alts), [im.file]: e.target.value } })} />
                </div>
                <div className="hh-act">
                  <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                  <button type="button" onClick={() => move(i, 1)} disabled={i === f.images.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                  <button type="button" className="del" onClick={() => setF({ ...f, images: f.images.filter((_, n) => n !== i) })} aria-label="Remove image"><TrashIcon /></button>
                </div>
              </div>
            ))}
            {f.images.length < MAX && (
              <button type="button" className="hh-add" onClick={() => setPicking(true)}><PlusIcon /> Add image</button>
            )}
          </div>
          <p className={`counter ${f.images.length >= MIN ? 'ok' : 'warn'}`}>{f.images.length} of {MIN} to {MAX} images</p>
          <div className="fld hh-secs">
            <label htmlFor="hh-sec">Seconds each image stays</label>
            <input id="hh-sec" type="number" min="3" max="10" value={f.seconds} onChange={(e) => setF({ ...f, seconds: Number(e.target.value) })} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={HomeIcon} color="pink" title="Text" sub="The small badge, the heading and the paragraph." />
          <div className="fld">
            <label htmlFor="hh-badge">Badge <span className="opt">(small pill above the heading, optional)</span></label>
            <input id="hh-badge" value={f.badge} onChange={set('badge')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="hh-head">Heading</label>
            <textarea id="hh-head" rows={3} value={f.heading} onChange={set('heading')} maxLength={160} />
            <span className="hint"><InfoIcon /> Put *stars* around words to colour them yellow, like *Power of STEM*. Put a | where a new line should start.</span>
          </div>
          <div className="fld">
            <label htmlFor="hh-text">Paragraph</label>
            <textarea id="hh-text" rows={4} value={f.text} onChange={set('text')} maxLength={320} />
            <span className="hint">{f.text.length}/320</span>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Motto" sub="The pill under the paragraph." />
          <label className="switch-row">
            <span>Show the motto<small>For example Official Motto: Paradise of Wisdom.</small></span>
            <input type="checkbox" className="switch" checked={f.motto_enabled} onChange={flip('motto_enabled')} />
          </label>
          <div className={`row2 hs-fields ${f.motto_enabled ? '' : 'off'}`}>
            <div className="fld">
              <label htmlFor="hh-ml">Label</label>
              <input id="hh-ml" value={f.motto_label} onChange={set('motto_label')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="hh-mt">Motto</label>
              <input id="hh-mt" value={f.motto_text} onChange={set('motto_text')} maxLength={40} />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 3 }}>
          <SectionHead icon={InfoIcon} color="purple" title="Feature chips" sub={`Up to ${MAX_CHIPS} small pills with a glowing (neon) icon, under the buttons.`} />
          <div className="av-cards">
            {f.chips.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{c.text || 'New chip'}</b>
                  <div className="av-act">
                    <button type="button" className="del" onClick={() => setF({ ...f, chips: f.chips.filter((_, n) => n !== i) })} aria-label="Remove chip"><TrashIcon /></button>
                  </div>
                </div>
                <div className="fld">
                  <label htmlFor={`hh-c${i}`}>Text</label>
                  <input id={`hh-c${i}`} value={c.text} onChange={(e) => editChip(i, { text: e.target.value })} maxLength={30} />
                </div>
                <div className="av-icons">
                  {Object.entries(COURSE_ICONS).map(([k, { label, Icon }]) => (
                    <button type="button" key={k} className={c.icon === k ? 'on' : ''} style={{ color: neonOf(k) }} onClick={() => editChip(i, { icon: k })} aria-label={label} aria-pressed={c.icon === k} title={label}><Icon /></button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {f.chips.length < MAX_CHIPS && <button type="button" className="fs-add" onClick={() => setF({ ...f, chips: [...f.chips, { icon: 'star', text: '' }] })}><PlusIcon /> Add chip</button>}
        </section>

        <section className="set-card" style={{ '--i': 4 }}>
          <SectionHead icon={SendIcon} color="blue" title="Buttons" sub="The pink main button and the glass second button." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="hh-b1t">Main button text</label>
              <input id="hh-b1t" value={f.btn1_text} onChange={set('btn1_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="hh-b1u">Main button link</label>
              <input id="hh-b1u" value={f.btn1_url} onChange={set('btn1_url')} placeholder="/about or https://..." />
            </div>
          </div>
          <label className="switch-row">
            <span>Show the second button<small>For example Admission Enquiry.</small></span>
            <input type="checkbox" className="switch" checked={f.btn2_enabled} onChange={flip('btn2_enabled')} />
          </label>
          <div className={`row2 hs-fields ${f.btn2_enabled ? '' : 'off'}`}>
            <div className="fld">
              <label htmlFor="hh-b2t">Second button text</label>
              <input id="hh-b2t" value={f.btn2_text} onChange={set('btn2_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="hh-b2u">Second button link</label>
              <input id="hh-b2u" value={f.btn2_url} onChange={set('btn2_url')} placeholder="/#enquiry or https://..." />
            </div>
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save hero'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {picking && (
        <ImagePicker
          picked={files}
          max={MAX}
          room={MAX - f.images.length}
          onClose={() => setPicking(false)}
          onAdd={(im) => setF((cur) => (cur.images.length >= MAX ? cur : { ...cur, images: [...cur.images, { file: im.file, url: im.url }] }))}
        />
      )}
    </>
  )
}
