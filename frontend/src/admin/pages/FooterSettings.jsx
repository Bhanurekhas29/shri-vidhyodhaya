import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, post } from '../../services/api.js'
import { LOGO } from '../../config/site.js'
import { LayoutBottomIcon, InfoIcon, LinkIcon, PhoneIcon, ShareIcon, ClockIcon, SendIcon, PlusIcon, TrashIcon, AlertIcon } from '../components/Icons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/footer-settings.css'
import SectionHead from '../components/SectionHead.jsx'

// Editable list of links (name + address)
function LinkList({ rows, max, onChange, namePh, urlPh }) {
  const edit = (i, patch) => onChange(rows.map((r, n) => (n === i ? { ...r, ...patch } : r)))
  return (
    <div className="fs-list">
      {rows.map((r, i) => (
        <div className="fs-link" key={i}>
          <span className="hs-num">{i + 1}</span>
          <input value={r.label} onChange={(e) => edit(i, { label: e.target.value })} maxLength={30} placeholder={namePh} aria-label="Link name" />
          <input value={r.url} onChange={(e) => edit(i, { url: e.target.value })} placeholder={urlPh} aria-label="Link address" />
          <button type="button" className="fs-del" onClick={() => onChange(rows.filter((_, n) => n !== i))} aria-label="Remove link"><TrashIcon /></button>
        </div>
      ))}
      {rows.length < max && (
        <button type="button" className="fs-add" onClick={() => onChange([...rows, { label: '', url: '' }])}><PlusIcon /> Add link</button>
      )}
    </div>
  )
}

export default function FooterSettings() {
  const [data, setData] = useState(null) // { footer, brand, header }
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/footer.php').then((r) => {
      if (cancelled || !r.footer) return
      setData(r)
      setF(r.footer)
    })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const flip = (key) => (e) => setF({ ...f, [key]: e.target.checked })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/footer.php', f)
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Footer saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>Footer</h1>
        <p>The bottom of every website page: about, links, contact, social pages and copyright.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="purple" title="About" sub="Logo, name and a short line under it." />
          <div className="hs-logo">
            <img src={data.brand.footer_logo || LOGO} alt="Footer logo" />
            <p>The logo comes from Brand &amp; Credit and the name from the Header page. <Link to="/admin/brand-credit">Change the footer logo</Link></p>
          </div>
          <div className="fld">
            <label htmlFor="f-about">About text</label>
            <textarea id="f-about" rows={3} value={f.about} onChange={set('about')} maxLength={220} />
            <span className="hint">{f.about.length}/220</span>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={LinkIcon} color="blue" title="Quick links" sub="Up to 8 links in the first footer column." />
          <LinkList rows={f.links} max={8} onChange={(links) => setF({ ...f, links })} namePh="Name, e.g. Academics" urlPh="/courses or https://..." />
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={PhoneIcon} color="pink" title="Contact us" sub="Shown in the third footer column." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="f-phone">Phone</label>
              <input id="f-phone" value={f.phone} onChange={set('phone')} maxLength={20} inputMode="tel" />
            </div>
            <div className="fld">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" type="email" value={f.email} onChange={set('email')} />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="f-addr">Address</label>
            <input id="f-addr" value={f.address} onChange={set('address')} maxLength={200} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 3 }}>
          <SectionHead icon={ShareIcon} color="orange" title="Follow us" sub="A link left empty is not shown on the website." />
          <div className="fld">
            <label htmlFor="f-follow">Short text</label>
            <textarea id="f-follow" rows={3} value={f.follow_text} onChange={set('follow_text')} maxLength={220} />
          </div>
          <div className="fld">
            <label>Social links <span className="opt">(title and link, up to 10)</span></label>
            <LinkList rows={f.socials} max={10} onChange={(socials) => setF({ ...f, socials })} namePh="Title, e.g. WhatsApp" urlPh="https://..." />
            <span className="hint">The icon follows the link: Google Business, Facebook, Instagram, YouTube, WhatsApp (https://wa.me/91…), X or LinkedIn.</span>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 4 }}>
          <SectionHead icon={ClockIcon} color="purple" title="Campus hours" sub="The small box under the follow text." />
          <label className="switch-row">
            <span>Show the hours box<small>Heading and two lines of timings.</small></span>
            <input type="checkbox" className="switch" checked={f.hours_enabled} onChange={flip('hours_enabled')} />
          </label>
          <div className={`hs-fields ${f.hours_enabled ? '' : 'off'}`}>
            <div className="fld">
              <label htmlFor="f-ht">Heading</label>
              <input id="f-ht" value={f.hours_title} onChange={set('hours_title')} maxLength={30} />
            </div>
            <div className="row2">
              <div className="fld">
                <label htmlFor="f-h1">Line 1</label>
                <input id="f-h1" value={f.hours_line1} onChange={set('hours_line1')} maxLength={60} />
              </div>
              <div className="fld">
                <label htmlFor="f-h2">Line 2</label>
                <input id="f-h2" value={f.hours_line2} onChange={set('hours_line2')} maxLength={60} />
              </div>
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 5 }}>
          <SectionHead icon={SendIcon} color="blue" title="Footer button" sub="The white button at the bottom of the last column." />
          <label className="switch-row">
            <span>Show the button<small>For example Book a Campus Tour.</small></span>
            <input type="checkbox" className="switch" checked={f.tour_enabled} onChange={flip('tour_enabled')} />
          </label>
          <div className={`row2 hs-fields ${f.tour_enabled ? '' : 'off'}`}>
            <div className="fld">
              <label htmlFor="f-tt">Button text</label>
              <input id="f-tt" value={f.tour_text} onChange={set('tour_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="f-tu">Button link</label>
              <input id="f-tu" value={f.tour_url} onChange={set('tour_url')} placeholder="/#enquiry or https://..." />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 6 }}>
          <SectionHead icon={LayoutBottomIcon} color="pink" title="Bottom bar" sub="Copyright line, extra links and a note on the right." />
          <div className="fld">
            <label htmlFor="f-copy">Copyright text <span className="opt">(the year is added automatically)</span></label>
            <input id="f-copy" value={f.copyright} onChange={set('copyright')} maxLength={120} />
          </div>
          <div className="fld">
            <label>Bottom links <span className="opt">(up to 4, for example Privacy Policy)</span></label>
            <LinkList rows={f.bottom_links} max={4} onChange={(bottom_links) => setF({ ...f, bottom_links })} namePh="Name" urlPh="/page or https://..." />
          </div>
          <div className="fld">
            <label htmlFor="f-note">Note on the right</label>
            <input id="f-note" value={f.bottom_note} onChange={set('bottom_note')} maxLength={60} />
          </div>
          <p className="help">The “Designed &amp; Developed by” row is turned on or off in <Link to="/admin/brand-credit">Brand &amp; Credit</Link>.</p>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><LayoutBottomIcon /> {saving ? 'Saving...' : 'Save footer'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
