import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, HeartIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import { CHAMP_ICONS } from '../../components/home/champIcons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'

const MAX = 8

export default function HomeChampions() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [pickFor, setPickFor] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-champions.php').then((r) => { if (!cancelled && r.champions) setF(r.champions) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const edit = (i, patch) => setF({ ...f, items: f.items.map((c, n) => (n === i ? { ...c, ...patch } : c)) })
  const move = (i, d) => {
    const items = [...f.items]
    ;[items[i], items[i + d]] = [items[i + d], items[i]]
    setF({ ...f, items })
  }
  const add = () => setF({ ...f, items: [...f.items, { icon: 'star', caption: '', photo: null }] })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/home-champions.php', { ...f, items: f.items.map((c) => ({ ...c, photo: c.photo?.file || '' })) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Champions section saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Our Little Champions</h1>
        <p>The pink “Every Little Achievement Deserves to Shine” section with winner photos.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="pink" title="Heading and button" sub="The small label, the title, a short text and the pink button." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="ch-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="ch-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="ch-h">Title</label>
            <input id="ch-h" value={f.heading} onChange={set('heading')} maxLength={90} />
            <span className="hint"><InfoIcon /> Words between *stars* are pink, like *Deserves to Shine!*</span>
          </div>
          <div className="fld">
            <label htmlFor="ch-t">Short text</label>
            <textarea id="ch-t" rows={3} value={f.text} onChange={set('text')} maxLength={260} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ch-bt">Button text</label>
              <input id="ch-bt" value={f.btn_text} onChange={set('btn_text')} maxLength={25} />
            </div>
            <div className="fld">
              <label htmlFor="ch-bu">Button link <span className="opt">(empty hides the button)</span></label>
              <input id="ch-bu" value={f.btn_url} onChange={set('btn_url')} placeholder="/gallery or https://..." />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={HeartIcon} color="orange" title="Champion photos" sub={`Up to ${MAX} photos with a caption each. Use clean photos of one child or a family; the arrows change the order.`} />
          <div className="av-cards">
            {f.items.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{c.caption || 'New photo'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.items.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, items: f.items.filter((_, n) => n !== i) })} aria-label="Remove photo"><TrashIcon /></button>
                  </div>
                </div>
                <div className="av-body">
                  <div className="av-photo">
                    {c.photo ? <img src={c.photo.url} alt="" /> : <span><ImageIcon /> No photo</span>}
                    <button type="button" className="btn-sm" onClick={() => setPickFor(i)}>{c.photo ? 'Change photo' : 'Choose photo'}</button>
                  </div>
                  <div className="av-fields">
                    <div className="fld">
                      <label htmlFor={`ch-c${i}`}>Caption <span className="opt">(white pill under the photo)</span></label>
                      <input id={`ch-c${i}`} value={c.caption} onChange={(e) => edit(i, { caption: e.target.value })} maxLength={30} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`ch-alt${i}`}>Photo description (alt text) <span className="opt">(for Google and screen readers)</span></label>
                      <textarea id={`ch-alt${i}`} rows={2} value={c.alt || ''} onChange={(e) => edit(i, { alt: e.target.value })} maxLength={200} />
                    </div>
                    <div>
                      <span className="av-lbl">Caption icon</span>
                      <div className="av-icons">
                        {Object.entries(CHAMP_ICONS).map(([k, { label, Icon }]) => (
                          <button type="button" key={k} className={c.icon === k ? 'on' : ''} onClick={() => edit(i, { icon: k })} aria-label={label} aria-pressed={c.icon === k} title={label}><Icon /></button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {f.items.length < MAX && <button type="button" className="fs-add" onClick={add}><PlusIcon /> Add photo</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Champions section'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {pickFor !== null && (
        <ImagePicker
          picked={f.items[pickFor]?.photo ? [f.items[pickFor].photo.file] : []}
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
