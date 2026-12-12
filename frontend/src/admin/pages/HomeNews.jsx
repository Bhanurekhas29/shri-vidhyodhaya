import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import { NEWS_THEMES } from '../../components/home/newsThemes.js'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'

const MAX = 6

export default function HomeNews() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [pickFor, setPickFor] = useState(null)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/home-news.php').then((r) => { if (!cancelled && r.news) setF(r.news) })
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
  const add = () => setF({ ...f, items: [...f.items, { theme: 'yellow', tag: '', title: '', text: '', photo: null, url: '' }] })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/home-news.php', { ...f, items: f.items.map((c) => ({ ...c, photo: c.photo?.file || '' })) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('School updates saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Home · School Updates</h1>
        <p>The “Latest News &amp; Events” list shown beside the About block.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Heading" sub="The small label, the title and a short line." />
          <label className="switch-row">
            <span>Show this section<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="nw-l">Label <span className="opt">(small pill, optional)</span></label>
            <input id="nw-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="nw-h">Title</label>
            <input id="nw-h" value={f.heading} onChange={set('heading')} maxLength={60} />
          </div>
          <div className="fld">
            <label htmlFor="nw-t">Short text</label>
            <textarea id="nw-t" rows={2} value={f.text} onChange={set('text')} maxLength={200} />
          </div>
          <div className="fld">
            <label htmlFor="nw-b">Link text <span className="opt">(on every item, like “Read More”)</span></label>
            <input id="nw-b" value={f.btn_text} onChange={set('btn_text')} maxLength={20} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="blue" title="News and events" sub={`Up to ${MAX} items. Use the arrows to change their order.`} />
          <div className="av-cards">
            {f.items.map((c, i) => (
              <div className="av-card" key={i}>
                <div className="av-top">
                  <span className="hs-num">{i + 1}</span>
                  <b>{c.title || 'New item'}</b>
                  <div className="av-act">
                    <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                    <button type="button" onClick={() => move(i, 1)} disabled={i === f.items.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                    <button type="button" className="del" onClick={() => setF({ ...f, items: f.items.filter((_, n) => n !== i) })} aria-label="Remove item"><TrashIcon /></button>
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
                        <label htmlFor={`nw-tag${i}`}>Tag <span className="opt">(small pill)</span></label>
                        <input id={`nw-tag${i}`} value={c.tag} onChange={(e) => edit(i, { tag: e.target.value })} maxLength={30} />
                      </div>
                      <div className="fld">
                        <label htmlFor={`nw-ti${i}`}>Title</label>
                        <input id={`nw-ti${i}`} value={c.title} onChange={(e) => edit(i, { title: e.target.value })} maxLength={40} />
                      </div>
                    </div>
                    <div className="fld">
                      <label htmlFor={`nw-tx${i}`}>Text</label>
                      <textarea id={`nw-tx${i}`} rows={2} value={c.text} onChange={(e) => edit(i, { text: e.target.value })} maxLength={160} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`nw-alt${i}`}>Photo description (alt text) <span className="opt">(for Google and screen readers)</span></label>
                      <textarea id={`nw-alt${i}`} rows={2} value={c.alt || ''} onChange={(e) => edit(i, { alt: e.target.value })} maxLength={200} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`nw-aria${i}`}>Link label for screen readers <span className="opt">(optional, like “Learn more about Pre-KG”)</span></label>
                      <input id={`nw-aria${i}`} value={c.aria || ''} onChange={(e) => edit(i, { aria: e.target.value })} maxLength={120} />
                    </div>
                    <div className="fld">
                      <label htmlFor={`nw-u${i}`}>Link address <span className="opt">(empty hides the link)</span></label>
                      <input id={`nw-u${i}`} value={c.url} onChange={(e) => edit(i, { url: e.target.value })} placeholder="/page or https://..." />
                    </div>
                  </div>
                </div>
                <div className="av-pick">
                  <div>
                    <span className="av-lbl">Colour</span>
                    <div className="av-swatches">
                      {Object.entries(NEWS_THEMES).map(([k, v]) => (
                        <button type="button" key={k} className={c.theme === k ? 'on' : ''} style={{ background: v.swatch }} onClick={() => edit(i, { theme: k })} aria-label={v.label} aria-pressed={c.theme === k} title={v.label} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {f.items.length < MAX && <button type="button" className="fs-add" onClick={add}><PlusIcon /> Add item</button>}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save School Updates'}</button>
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
