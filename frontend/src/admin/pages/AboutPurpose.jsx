import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, ImageIcon, HeartIcon, PlusIcon, TrashIcon, AlertIcon, HomeIcon, ArrowUpIcon, ArrowDownIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import { STEMP_COLORS } from '../../components/about/stemColors.js'
import { PURP_ICONS } from '../../components/about/purposeIcons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'
import '../styles/footer-settings.css'

const MAX = 6
const MIN = 2

export default function AboutPurpose() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-purpose.php').then((r) => { if (!cancelled && r.purpose) setF(r.purpose) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const edit = (i, patch) => setF({ ...f, items: f.items.map((c, n) => (n === i ? { ...c, ...patch } : c)) })
  const move = (i, d) => {
    const list = [...f.items]
    ;[list[i], list[i + d]] = [list[i + d], list[i]]
    setF({ ...f, items: list })
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-purpose.php', { ...f, photo: f.photo?.file || '' })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Our Purpose saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · Our Purpose</h1>
        <p>A photo on the left, and the heading with Vision, Mission and other points on the right.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Text" sub="The small pill, the heading and a paragraph." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ap2-s">Pill, first part <span className="opt">(orange italic)</span></label>
              <input id="ap2-s" value={f.pill_script} onChange={set('pill_script')} maxLength={25} />
            </div>
            <div className="fld">
              <label htmlFor="ap2-p">Pill, second part <span className="opt">(pink)</span></label>
              <input id="ap2-p" value={f.pill} onChange={set('pill')} maxLength={30} />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="ap2-h">Heading</label>
            <textarea id="ap2-h" rows={2} value={f.heading} onChange={set('heading')} maxLength={90} />
            <span className="hint"><InfoIcon /> Put *stars* around words to colour them pink, like *Brighter Future.*</span>
          </div>
          <div className="fld">
            <label htmlFor="ap2-x">Paragraph</label>
            <textarea id="ap2-x" rows={3} value={f.text} onChange={set('text')} maxLength={260} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={ImageIcon} color="pink" title="Photo" sub="The picture on the left, inside a white frame with decorative rings." />
          <div className="ap-photo">
            {f.photo ? <img src={f.photo.url} alt="" /> : <div className="ap-none"><ImageIcon /> No photo chosen</div>}
            <div className="ap-btns">
              <button type="button" className="btn-sm" onClick={() => setPicking(true)}>{f.photo ? 'Change photo' : <><PlusIcon /> Choose photo</>}</button>
            </div>
          </div>
          <div className="fld">
            <label htmlFor="ap-palt">Photo description <span className="opt">(read aloud by screen readers and used by search engines)</span></label>
            <input id="ap-palt" value={f.photo_alt || ''} onChange={set('photo_alt')} maxLength={200} placeholder="Describe what the photo shows" />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={HeartIcon} color="purple" title="Points" sub={`Between ${MIN} and ${MAX} points shown in two columns. Use the arrows to change their order.`} />
          <div className="av-cards">
            {f.items.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{c.title || 'New point'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.items.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, items: f.items.filter((_, n) => n !== i) })} disabled={f.items.length <= MIN} aria-label="Remove point"><TrashIcon /></button>
                  </div>
                </div>
                <div className="av-fields">
                  <div className="fld">
                    <label htmlFor={`ap2-t${i}`}>Title</label>
                    <input id={`ap2-t${i}`} value={c.title} onChange={(e) => edit(i, { title: e.target.value })} maxLength={40} />
                  </div>
                  <div className="fld">
                    <label htmlFor={`ap2-d${i}`}>Text</label>
                    <textarea id={`ap2-d${i}`} rows={3} value={c.text} onChange={(e) => edit(i, { text: e.target.value })} maxLength={220} />
                  </div>
                </div>
                <div className="av-pick">
                  <div>
                    <span className="av-lbl">Colour</span>
                    <div className="av-swatches">
                      {Object.entries(STEMP_COLORS).map(([k, v]) => (
                        <button type="button" key={k} className={c.color === k ? 'on' : ''} style={{ background: v.swatch }} onClick={() => edit(i, { color: k })} aria-label={v.label} aria-pressed={c.color === k} title={v.label} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="av-lbl">Icon</span>
                    <div className="av-icons">
                      {Object.entries(PURP_ICONS).map(([k, { label, Icon }]) => (
                        <button type="button" key={k} className={c.icon === k ? 'on' : ''} onClick={() => edit(i, { icon: k })} aria-label={label} aria-pressed={c.icon === k} title={label}><Icon /></button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {f.items.length < MAX && <button type="button" className="fs-add" onClick={() => setF({ ...f, items: [...f.items, { color: 'pink', icon: 'star', title: '', text: '' }] })}><PlusIcon /> Add point</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Our Purpose'}</button>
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
