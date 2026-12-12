import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import { ADV_ICONS, ADV_COLORS } from '../../components/home/advantageIcons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'

const MIN = 3
const MAX = 8

export default function HomeAdvantages() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [pickFor, setPickFor] = useState(null) // card number whose photo is being chosen
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-advantages.php').then((r) => { if (!cancelled && r.advantages) setF(r.advantages) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const edit = (i, patch) => setF({ ...f, cards: f.cards.map((c, n) => (n === i ? { ...c, ...patch } : c)) })
  const move = (i, d) => {
    const cards = [...f.cards]
    ;[cards[i], cards[i + d]] = [cards[i + d], cards[i]]
    setF({ ...f, cards })
  }
  const add = () => setF({ ...f, cards: [...f.cards, { color: 'pink', icon: 'star', photo: null, title: '', text: '', url: '' }] })

  async function save(e) {
    e.preventDefault()
    setError('')
    if (f.cards.length < MIN) return setError(`Keep at least ${MIN} cards`)
    setSaving(true)
    const res = await post('/admin/home-advantages.php', { ...f, cards: f.cards.map((c) => ({ ...c, photo: c.photo?.file || '' })) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Advantages saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · Our Advantages</h1>
        <p>The “Why choose us” section: a heading and a row of coloured cards.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Heading" sub="The small label, the title and a short line above the cards." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="av-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="av-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="av-h">Title</label>
            <input id="av-h" value={f.heading} onChange={set('heading')} maxLength={100} />
            <span className="hint"><InfoIcon /> Words between *stars* are pink, the rest is navy. The default has stars around everything.</span>
          </div>
          <div className="fld">
            <label htmlFor="av-s">Short line</label>
            <textarea id="av-s" rows={2} value={f.subtitle} onChange={set('subtitle')} maxLength={200} />
          </div>
          <div className="fld">
            <label htmlFor="av-b">Card button text <span className="opt">(empty hides the buttons)</span></label>
            <input id="av-b" value={f.btn_text} onChange={set('btn_text')} maxLength={20} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="purple" title="Cards" sub={`Between ${MIN} and ${MAX} cards. Use the arrows to change their order.`} />
          <div className="av-cards">
            {f.cards.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{c.title || 'New card'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.cards.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, cards: f.cards.filter((_, n) => n !== i) })} disabled={f.cards.length <= MIN} aria-label="Remove card"><TrashIcon /></button>
                  </div>
                </div>

                <div className="av-body">
                  <div className="av-photo">
                    {c.photo ? <img src={c.photo.url} alt="" /> : <span><ImageIcon /> No photo</span>}
                    <button type="button" className="btn-sm" onClick={() => setPickFor(i)}>{c.photo ? 'Change photo' : 'Choose photo'}</button>
                  </div>

                  <div className="av-fields">
                    <div className="fld">
                      <label htmlFor={`av-t${i}`}>Title</label>
                      <input id={`av-t${i}`} value={c.title} onChange={(e) => edit(i, { title: e.target.value })} maxLength={30} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`av-x${i}`}>Text</label>
                      <textarea id={`av-x${i}`} rows={3} value={c.text} onChange={(e) => edit(i, { text: e.target.value })} maxLength={160} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`av-alt${i}`}>Photo description (alt text) <span className="opt">(for Google and screen readers)</span></label>
                      <textarea id={`av-alt${i}`} rows={2} value={c.alt || ''} onChange={(e) => edit(i, { alt: e.target.value })} maxLength={200} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`av-aria${i}`}>Link label for screen readers <span className="opt">(optional, like “Learn more about Pre-KG”)</span></label>
                      <input id={`av-aria${i}`} value={c.aria || ''} onChange={(e) => edit(i, { aria: e.target.value })} maxLength={120} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`av-u${i}`}>Button link <span className="opt">(empty hides this button)</span></label>
                      <input id={`av-u${i}`} value={c.url} onChange={(e) => edit(i, { url: e.target.value })} placeholder="/courses or https://..." />
                    </div>
                  </div>
                </div>

                <div className="av-pick">
                  <div>
                    <span className="av-lbl">Colour</span>
                    <div className="av-swatches">
                      {Object.entries(ADV_COLORS).map(([k, v]) => (
                        <button type="button" key={k} className={c.color === k ? 'on' : ''} style={{ background: v.bg }} onClick={() => edit(i, { color: k })} aria-label={v.label} aria-pressed={c.color === k} title={v.label} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="av-lbl">Icon</span>
                    <div className="av-icons">
                      {Object.entries(ADV_ICONS).map(([k, { label, Icon }]) => (
                        <button type="button" key={k} className={c.icon === k ? 'on' : ''} onClick={() => edit(i, { icon: k })} aria-label={label} aria-pressed={c.icon === k} title={label}><Icon /></button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {f.cards.length < MAX && <button type="button" className="fs-add" onClick={add}><PlusIcon /> Add card</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save advantages'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {pickFor !== null && (
        <ImagePicker
          picked={f.cards[pickFor]?.photo ? [f.cards[pickFor].photo.file] : []}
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
