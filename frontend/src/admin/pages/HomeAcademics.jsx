import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import { ACAD_COLORS } from '../../components/home/academicsColors.js'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'

const MIN = 2
const MAX = 6

export default function HomeAcademics() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [pickFor, setPickFor] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-academics.php').then((r) => { if (!cancelled && r.academics) setF(r.academics) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const edit = (i, patch) => setF({ ...f, cars: f.cars.map((c, n) => (n === i ? { ...c, ...patch } : c)) })
  const move = (i, d) => {
    const cars = [...f.cars]
    ;[cars[i], cars[i + d]] = [cars[i + d], cars[i]]
    setF({ ...f, cars })
  }
  const add = () => setF({ ...f, cars: [...f.cars, { color: 'pink', chip: '', title: '', photo: null, text: '', url: '' }] })

  async function save(e) {
    e.preventDefault()
    setError('')
    if (f.cars.length < MIN) return setError(`Keep at least ${MIN} cars`)
    setSaving(true)
    const res = await post('/admin/home-academics.php', { ...f, cars: f.cars.map((c) => ({ ...c, photo: c.photo?.file || '' })) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Academics saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Our Academics</h1>
        <p>The “Learning begins with a little wonder” section: a train with one car for each class.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Heading" sub="The small label, the title and a short line above the train." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="ac-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="ac-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="ac-h">Title</label>
            <input id="ac-h" value={f.heading} onChange={set('heading')} maxLength={100} />
            <span className="hint"><InfoIcon /> Words between *stars* are orange, like *Little Wonder.*</span>
          </div>
          <div className="fld">
            <label htmlFor="ac-s">Short line</label>
            <textarea id="ac-s" rows={2} value={f.subtitle} onChange={set('subtitle')} maxLength={200} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={HomeIcon} color="blue" title="Train engine" sub="The blue engine at the front of the train." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="ac-e">Train name</label>
              <input id="ac-e" value={f.engine} onChange={set('engine')} maxLength={24} />
            </div>
            <div className="fld">
              <label htmlFor="ac-r">Route name</label>
              <input id="ac-r" value={f.route_name} onChange={set('route_name')} maxLength={30} />
            </div>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ac-f">Flag text</label>
              <input id="ac-f" value={f.flag} onChange={set('flag')} maxLength={8} />
            </div>
            <div className="fld">
              <label htmlFor="ac-b">Car button text <span className="opt">(empty hides the buttons)</span></label>
              <input id="ac-b" value={f.btn_text} onChange={set('btn_text')} maxLength={20} />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="purple" title="Train cars" sub={`Between ${MIN} and ${MAX} cars, one for each class. The car number (01, 02...) is added automatically.`} />
          <div className="av-cards">
            {f.cars.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{c.title || 'New car'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.cars.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, cars: f.cars.filter((_, n) => n !== i) })} disabled={f.cars.length <= MIN} aria-label="Remove car"><TrashIcon /></button>
                  </div>
                </div>

                <div className="av-body">
                  <div className="av-photo">
                    {c.photo ? <img src={c.photo.url} alt="" /> : <span><ImageIcon /> No photo</span>}
                    <button type="button" className="btn-sm" onClick={() => setPickFor(i)}>{c.photo ? 'Change photo' : 'Choose photo'}</button>
                  </div>

                  <div className="av-fields">
                    <div className="row2">
                      <div className="fld">
                        <label htmlFor={`ac-c${i}`}>Small label <span className="opt">(top of the car)</span></label>
                        <input id={`ac-c${i}`} value={c.chip} onChange={(e) => edit(i, { chip: e.target.value })} maxLength={24} />
                      </div>
                      <div className="fld">
                        <label htmlFor={`ac-t${i}`}>Class name</label>
                        <input id={`ac-t${i}`} value={c.title} onChange={(e) => edit(i, { title: e.target.value })} maxLength={24} />
                      </div>
                    </div>
                    <div className="fld">
                      <label htmlFor={`ac-x${i}`}>Text</label>
                      <textarea id={`ac-x${i}`} rows={3} value={c.text} onChange={(e) => edit(i, { text: e.target.value })} maxLength={120} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`ac-alt${i}`}>Photo description (alt text) <span className="opt">(for Google and screen readers)</span></label>
                      <textarea id={`ac-alt${i}`} rows={2} value={c.alt || ''} onChange={(e) => edit(i, { alt: e.target.value })} maxLength={200} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`ac-aria${i}`}>Link label for screen readers <span className="opt">(optional, like “Learn more about Pre-KG”)</span></label>
                      <input id={`ac-aria${i}`} value={c.aria || ''} onChange={(e) => edit(i, { aria: e.target.value })} maxLength={120} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`ac-u${i}`}>Button link <span className="opt">(empty hides this button)</span></label>
                      <input id={`ac-u${i}`} value={c.url} onChange={(e) => edit(i, { url: e.target.value })} placeholder="/courses or https://..." />
                    </div>
                  </div>
                </div>

                <div className="av-pick">
                  <div>
                    <span className="av-lbl">Car colour</span>
                    <div className="av-swatches">
                      {Object.entries(ACAD_COLORS).map(([k, v]) => (
                        <button type="button" key={k} className={c.color === k ? 'on' : ''} style={{ background: v.bg }} onClick={() => edit(i, { color: k })} aria-label={v.label} aria-pressed={c.color === k} title={v.label} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {f.cars.length < MAX && <button type="button" className="fs-add" onClick={add}><PlusIcon /> Add car</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save academics'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {pickFor !== null && (
        <ImagePicker
          picked={f.cars[pickFor]?.photo ? [f.cars[pickFor].photo.file] : []}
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
