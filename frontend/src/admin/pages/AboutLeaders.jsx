import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, ImageIcon, UsersIcon, PlusIcon, TrashIcon, AlertIcon, HomeIcon, ArrowUpIcon, ArrowDownIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import { LEADER_COLORS } from '../../components/about/leaderColors.js'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'
import '../styles/footer-settings.css'

const MAX = 4

export default function AboutLeaders() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [pickFor, setPickFor] = useState(-1)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-leaders.php').then((r) => { if (!cancelled && r.leaders) setF(r.leaders) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const edit = (i, patch) => setF({ ...f, leaders: f.leaders.map((l, n) => (n === i ? { ...l, ...patch } : l)) })
  const move = (i, d) => {
    const list = [...f.leaders]
    const j = i + d
    if (j < 0 || j >= list.length) return
    ;[list[i], list[j]] = [list[j], list[i]]
    setF({ ...f, leaders: list })
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-leaders.php', { ...f, leaders: f.leaders.map((l) => ({ ...l, photo: l.photo?.file || '' })) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Our Leadership saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · Our Leadership</h1>
        <p>A card with a short welcome on the left and the school leaders on the right.</p>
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
          <SectionHead icon={HomeIcon} color="pink" title="Text" sub="The left side of the card." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="al-p">Top pill</label>
              <input id="al-p" value={f.pill} onChange={set('pill')} maxLength={60} />
            </div>
            <div className="fld">
              <label htmlFor="al-e">Eyebrow <span className="opt">(small orange line)</span></label>
              <input id="al-e" value={f.eyebrow} onChange={set('eyebrow')} maxLength={30} />
            </div>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="al-el">Top right small line 1</label>
              <input id="al-el" value={f.est_label} onChange={set('est_label')} maxLength={20} />
            </div>
            <div className="fld">
              <label htmlFor="al-et">Top right small line 2</label>
              <input id="al-et" value={f.est_text} onChange={set('est_text')} maxLength={20} />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="al-h">Heading</label>
            <input id="al-h" value={f.heading} onChange={set('heading')} maxLength={60} />
            <span className="hint"><InfoIcon /> Put *stars* around words to colour them orange, like *Our Leaders*</span>
          </div>
          <div className="fld">
            <label htmlFor="al-x">Paragraph</label>
            <textarea id="al-x" rows={3} value={f.text} onChange={set('text')} maxLength={220} />
            <span className="hint">{f.text.length}/220</span>
          </div>
          <div className="fld">
            <label htmlFor="al-c">Bottom chip <span className="opt">(empty hides it)</span></label>
            <input id="al-c" value={f.chip} onChange={set('chip')} maxLength={30} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={UsersIcon} color="purple" title="Leaders" sub={`Between 1 and ${MAX} leaders. Use the arrows to change their order.`} />
          <div className="av-cards">
            {f.leaders.map((l, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{l.name || 'New leader'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.leaders.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, leaders: f.leaders.filter((_, n) => n !== i) })} disabled={f.leaders.length <= 1} aria-label="Remove leader"><TrashIcon /></button>
                  </div>
                </div>
                <div className="av-body">
                  <div className="av-photo">
                    {l.photo ? <img src={l.photo.url} alt="" /> : <span><ImageIcon /> No photo</span>}
                    <button type="button" className="btn-sm" onClick={() => setPickFor(i)}>{l.photo ? 'Change photo' : 'Choose photo'}</button>
                    {l.photo && <button type="button" className="btn-sm remove" onClick={() => edit(i, { photo: null })}><TrashIcon /> Remove</button>}
                  </div>
                  <div className="av-fields">
                    <div className="fld">
                      <label htmlFor={`al-alt${i}`}>Photo description <span className="opt">(for screen readers and search)</span></label>
                      <input id={`al-alt${i}`} value={l.alt || ''} onChange={(e) => edit(i, { alt: e.target.value })} maxLength={200} placeholder="Describe what the photo shows" />
                    </div>
                    <div className="fld">
                      <label htmlFor={`al-n${i}`}>Name</label>
                      <input id={`al-n${i}`} value={l.name} onChange={(e) => edit(i, { name: e.target.value })} maxLength={60} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`al-r${i}`}>Role</label>
                      <input id={`al-r${i}`} value={l.role} onChange={(e) => edit(i, { role: e.target.value })} maxLength={80} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`al-m${i}`}>Message <span className="opt">(shown in a glass card under the photo)</span></label>
                      <textarea id={`al-m${i}`} rows={10} value={l.message || ''} onChange={(e) => edit(i, { message: e.target.value })} maxLength={1800} />
                    </div>
                    <div>
                      <span className="av-lbl">Bar colour</span>
                      <div className="av-swatches">
                        {Object.entries(LEADER_COLORS).map(([k, v]) => (
                          <button type="button" key={k} className={l.color === k ? 'on' : ''} style={{ background: v.bg }} onClick={() => edit(i, { color: k })} aria-label={v.label} aria-pressed={l.color === k} title={v.label} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {f.leaders.length < MAX && <button type="button" className="fs-add" onClick={() => setF({ ...f, leaders: [...f.leaders, { name: '', role: '', color: 'purple', photo: null, message: '' }] })}><PlusIcon /> Add leader</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Our Leadership'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {pickFor >= 0 && (
        <ImagePicker
          picked={f.leaders[pickFor]?.photo ? [f.leaders[pickFor].photo.file] : []}
          room={1}
          max={1}
          single
          onClose={() => setPickFor(-1)}
          onAdd={(im) => setF((cur) => ({ ...cur, leaders: cur.leaders.map((l, n) => (n === pickFor ? { ...l, photo: { file: im.file, url: im.url } } : l)) }))}
        />
      )}
    </>
  )
}
