import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import { STEMP_COLORS } from '../../components/about/stemColors.js'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'
import '../styles/footer-settings.css'

const MAX = 6
const MIN = 2

export default function AboutCele() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [pickFor, setPickFor] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-cele.php').then((r) => { if (!cancelled && r.cele) setF(r.cele) })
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
  const add = () => setF({ ...f, cards: [...f.cards, { color: 'blue', tag: '', title: '', subtitle: '', text: '', photo: null }] })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-cele.php', { ...f, cards: f.cards.map((c) => ({ ...c, photo: c.photo?.file || '' })) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Section saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · Life & Celebrations</h1>
        <p>School events as cards under a heading, with a pink ribbon below them.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Heading" sub="The pill, the big heading and a short paragraph." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="nw-l">Label <span className="opt">(small pill with an orange dot)</span></label>
            <input id="nw-l" value={f.label} onChange={set('label')} maxLength={50} />
          </div>
          <div className="fld">
            <label htmlFor="nw-h">Heading</label>
            <input id="nw-h" value={f.heading} onChange={set('heading')} maxLength={90} />
          </div>
          <div className="fld">
            <label htmlFor="nw-t">Short text</label>
            <textarea id="nw-t" rows={3} value={f.text} onChange={set('text')} maxLength={260} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="blue" title="Cards" sub={`Between ${MIN} and ${MAX} cards. Use the arrows to change their order.`} />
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
                      <label htmlFor={`aa-altCele${i}`}>Photo description <span className="opt">(for screen readers and search)</span></label>
                      <input id={`aa-altCele${i}`} value={c.alt || ''} onChange={(e) => edit(i, { alt: e.target.value })} maxLength={200} placeholder="Describe what the photo shows" />
                    </div>
                    <div className="row2">
                      <div className="fld">
                        <label htmlFor={`nw-tag${i}`}>Tag <span className="opt">(coloured, on the photo)</span></label>
                        <input id={`nw-tag${i}`} value={c.tag} onChange={(e) => edit(i, { tag: e.target.value })} maxLength={25} />
                      </div>
                      <div className="fld">
                        <label htmlFor={`nw-ti${i}`}>Title</label>
                        <input id={`nw-ti${i}`} value={c.title} onChange={(e) => edit(i, { title: e.target.value })} maxLength={30} />
                      </div>
                    </div>
                    <div className="fld">
                      <label htmlFor={`nw-sb${i}`}>Small heading <span className="opt">(coloured, under the title)</span></label>
                      <input id={`nw-sb${i}`} value={c.subtitle} onChange={(e) => edit(i, { subtitle: e.target.value })} maxLength={35} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`nw-tx${i}`}>Text</label>
                      <textarea id={`nw-tx${i}`} rows={3} value={c.text} onChange={(e) => edit(i, { text: e.target.value })} maxLength={220} />
                    </div>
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
                </div>
              </div>
            ))}
          </div>
          {f.cards.length < MAX && <button type="button" className="fs-add" onClick={add}><PlusIcon /> Add card</button>}
          <div className="row2" style={{ marginTop: 18 }}>
            <div className="fld">
              <label htmlFor="nw-rb">Ribbon bold text <span className="opt">(pink ribbon below the cards)</span></label>
              <input id="nw-rb" value={f.ribbon_bold} onChange={set('ribbon_bold')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="nw-rt">Ribbon text</label>
              <input id="nw-rt" value={f.ribbon_text} onChange={set('ribbon_text')} maxLength={90} />
            </div>
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save section'}</button>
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
