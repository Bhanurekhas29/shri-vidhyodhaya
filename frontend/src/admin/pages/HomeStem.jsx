import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import { STEM_ICONS, STEM_THEMES } from '../../components/home/stemTheme.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'

const MAX = 4

// Row of icon buttons to choose one icon
function IconPick({ label, value, onChange }) {
  return (
    <div>
      <span className="av-lbl">{label}</span>
      <div className="av-icons">
        {Object.entries(STEM_ICONS).map(([k, { label: name, Icon }]) => (
          <button type="button" key={k} className={value === k ? 'on' : ''} onClick={() => onChange(k)} aria-label={name} aria-pressed={value === k} title={name}><Icon /></button>
        ))}
      </div>
    </div>
  )
}

export default function HomeStem() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [pickFor, setPickFor] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-stem.php').then((r) => { if (!cancelled && r.stem) setF(r.stem) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const editChip = (i, patch) => setF({ ...f, chips: f.chips.map((c, n) => (n === i ? { ...c, ...patch } : c)) })
  const edit = (i, patch) => setF({ ...f, programmes: f.programmes.map((c, n) => (n === i ? { ...c, ...patch } : c)) })
  const move = (i, d) => {
    const programmes = [...f.programmes]
    ;[programmes[i], programmes[i + d]] = [programmes[i + d], programmes[i]]
    setF({ ...f, programmes })
  }
  const add = () => setF({ ...f, programmes: [...f.programmes, { theme: 'yellow', tag: '', tag_icon: 'gear', photo: null, grade: '', title: '', text: '', feature: '', feature_icon: 'gear', link_text: 'Enquire', url: '/#enquiry' }] })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/home-stem.php', { ...f, programmes: f.programmes.map((c) => ({ ...c, photo: c.photo?.file || '' })) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('STEM section saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · STEM Powered School</h1>
        <p>The “Explore the exciting world of STEM” section with the S-T-E-M picture and the programme cards.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Heading" sub="The small label, the title, the tagline and a paragraph." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="st-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="st-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="st-h">Title</label>
            <input id="st-h" value={f.heading} onChange={set('heading')} maxLength={100} />
            <span className="hint"><InfoIcon /> Words between *stars* are orange, like *STEM!*</span>
          </div>
          <div className="fld">
            <label htmlFor="st-t">Tagline <span className="opt">(orange line under the title)</span></label>
            <input id="st-t" value={f.tagline} onChange={set('tagline')} maxLength={80} />
          </div>
          <div className="fld">
            <label htmlFor="st-x">Paragraph</label>
            <textarea id="st-x" rows={4} value={f.text} onChange={set('text')} maxLength={420} />
            <span className="hint">{f.text.length}/420</span>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={ImageIcon} color="purple" title="S-T-E-M picture" sub="The big picture with the four letters. The picture itself is fixed; you can edit the four boxes under it." />
          <label className="switch-row">
            <span>Show the picture and boxes<small>Switch off to show only the programme cards.</small></span>
            <input type="checkbox" className="switch" checked={f.show_art} onChange={(e) => setF({ ...f, show_art: e.target.checked })} />
          </label>
          <div className={`row2 hs-fields ${f.show_art ? '' : 'off'}`}>
            {f.chips.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="fld">
                  <label htmlFor={`st-ct${i}`}>{['S', 'T', 'E', 'M'][i]} · Title</label>
                  <input id={`st-ct${i}`} value={c.title} onChange={(e) => editChip(i, { title: e.target.value })} maxLength={20} />
                </div>
                <div className="fld" style={{ marginTop: 10 }}>
                  <label htmlFor={`st-cx${i}`}>Short line</label>
                  <input id={`st-cx${i}`} value={c.text} onChange={(e) => editChip(i, { text: e.target.value })} maxLength={50} />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="blue" title="Programme cards" sub={`Up to ${MAX} cards, such as Coding and 3D Printing. Use the arrows to change their order.`} />
          <div className="av-cards">
            {f.programmes.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{c.title || 'New card'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.programmes.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, programmes: f.programmes.filter((_, n) => n !== i) })} aria-label="Remove card"><TrashIcon /></button>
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
                        <label htmlFor={`st-tag${i}`}>Tag on the photo</label>
                        <input id={`st-tag${i}`} value={c.tag} onChange={(e) => edit(i, { tag: e.target.value })} maxLength={30} />
                      </div>
                      <div className="fld">
                        <label htmlFor={`st-gr${i}`}>Curriculum label</label>
                        <input id={`st-gr${i}`} value={c.grade} onChange={(e) => edit(i, { grade: e.target.value })} maxLength={30} />
                      </div>
                    </div>
                    <div className="fld">
                      <label htmlFor={`st-ti${i}`}>Title</label>
                      <input id={`st-ti${i}`} value={c.title} onChange={(e) => edit(i, { title: e.target.value })} maxLength={30} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`st-tx${i}`}>Text</label>
                      <textarea id={`st-tx${i}`} rows={3} value={c.text} onChange={(e) => edit(i, { text: e.target.value })} maxLength={200} />
                    </div>
                    <div className="row2">
                      <div className="fld">
                        <label htmlFor={`st-ft${i}`}>Feature line <span className="opt">(bottom left)</span></label>
                        <input id={`st-ft${i}`} value={c.feature} onChange={(e) => edit(i, { feature: e.target.value })} maxLength={40} />
                      </div>
                      <div className="fld">
                        <label htmlFor={`st-lt${i}`}>Link text <span className="opt">(bottom right)</span></label>
                        <input id={`st-lt${i}`} value={c.link_text} onChange={(e) => edit(i, { link_text: e.target.value })} maxLength={20} />
                      </div>
                    </div>
                    <div className="fld">
                      <label htmlFor={`st-alt${i}`}>Photo description (alt text) <span className="opt">(for Google and screen readers)</span></label>
                      <textarea id={`st-alt${i}`} rows={2} value={c.alt || ''} onChange={(e) => edit(i, { alt: e.target.value })} maxLength={200} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`st-aria${i}`}>Link label for screen readers <span className="opt">(optional, like “Learn more about Pre-KG”)</span></label>
                      <input id={`st-aria${i}`} value={c.aria || ''} onChange={(e) => edit(i, { aria: e.target.value })} maxLength={120} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`st-u${i}`}>Link address <span className="opt">(empty hides the link)</span></label>
                      <input id={`st-u${i}`} value={c.url} onChange={(e) => edit(i, { url: e.target.value })} placeholder="/#enquiry or https://..." />
                    </div>
                  </div>
                </div>

                <div className="av-pick">
                  <div>
                    <span className="av-lbl">Card colour</span>
                    <div className="av-swatches">
                      {Object.entries(STEM_THEMES).map(([k, v]) => (
                        <button type="button" key={k} className={c.theme === k ? 'on' : ''} style={{ background: v.swatch }} onClick={() => edit(i, { theme: k })} aria-label={v.label} aria-pressed={c.theme === k} title={v.label} />
                      ))}
                    </div>
                  </div>
                  <IconPick label="Tag icon" value={c.tag_icon} onChange={(k) => edit(i, { tag_icon: k })} />
                  <IconPick label="Feature icon" value={c.feature_icon} onChange={(k) => edit(i, { feature_icon: k })} />
                </div>
              </div>
            ))}
          </div>
          {f.programmes.length < MAX && <button type="button" className="fs-add" onClick={add}><PlusIcon /> Add card</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save STEM section'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {pickFor !== null && (
        <ImagePicker
          picked={f.programmes[pickFor]?.photo ? [f.programmes[pickFor].photo.file] : []}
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
