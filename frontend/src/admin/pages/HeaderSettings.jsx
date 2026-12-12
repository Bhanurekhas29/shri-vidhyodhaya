import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { api, post } from '../../services/api.js'
import { LOGO } from '../../config/site.js'
import { LayoutTopIcon, PinIcon, ImageIcon, MenuIcon, SendIcon, AlertIcon } from '../components/Icons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'

export default function HeaderSettings() {
  const [data, setData] = useState(null) // { header, brand }
  const [f, setF] = useState(null) // header being edited
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)
  useEffect(() => {
    let cancelled = false
    api('/admin/header.php').then((r) => {
      if (cancelled || !r.header) return
      setData(r)
      setF(r.header)
    })
    return () => { cancelled = true }
  }, [])

  function showToast(msg) {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const setMenu = (key, patch) => setF({ ...f, menu: f.menu.map((m) => (m.key === key ? { ...m, ...patch } : m)) })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/header.php', f)
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    showToast('Header saved')
  }

  return (
    <>
      <div className="page-head">
        <h1>Header</h1>
        <p>The top of every website page: contact bar, logo, menu and button.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <div className="hs-head">
            <span className="hs-chip pink"><PinIcon /></span>
            <div><h2>Top bar</h2><p>The thin contact strip above the menu.</p></div>
          </div>
          <label className="switch-row">
            <span>Show the top bar<small>The thin bar with address, phone and email.</small></span>
            <input type="checkbox" className="switch" checked={f.top_enabled} onChange={(e) => setF({ ...f, top_enabled: e.target.checked })} />
          </label>
          <div className={`hs-fields ${f.top_enabled ? '' : 'off'}`}>
          <div className="fld">
            <label htmlFor="h-addr">Address</label>
            <input id="h-addr" value={f.address} onChange={set('address')} maxLength={200} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="h-phone">Phone</label>
              <input id="h-phone" value={f.phone} onChange={set('phone')} maxLength={20} inputMode="tel" />
            </div>
            <div className="fld">
              <label htmlFor="h-email">Email</label>
              <input id="h-email" type="email" value={f.email} onChange={set('email')} />
            </div>
          </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <div className="hs-head">
            <span className="hs-chip purple"><ImageIcon /></span>
            <div><h2>Logo and name</h2><p>What visitors see first, at the left of the header.</p></div>
          </div>
          <div className="hs-logo">
            <img src={data.brand.header_logo || LOGO} alt="Header logo" />
            <p>The logo comes from Brand &amp; Credit. <Link to="/admin/brand-credit">Change the header logo</Link></p>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="h-main">School name (large)</label>
              <input id="h-main" value={f.name_main} onChange={set('name_main')} maxLength={40} />
            </div>
            <div className="fld">
              <label htmlFor="h-sub">Tagline (small, under the name)</label>
              <input id="h-sub" value={f.name_sub} onChange={set('name_sub')} maxLength={50} />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <div className="hs-head">
            <span className="hs-chip orange"><MenuIcon /></span>
            <div><h2>Menu</h2><p>The pages are fixed. You can rename an item or hide it.</p></div>
          </div>
          <div className="hs-menu">
            {f.menu.map((m) => (
              <div key={m.key} className={`hs-menu-row ${m.visible ? '' : 'off'}`}>
                <span className="hs-num">{f.menu.indexOf(m) + 1}</span>
                <div className="fld">
                  <label htmlFor={`m-${m.key}`}>Name</label>
                  <input id={`m-${m.key}`} value={m.label} onChange={(e) => setMenu(m.key, { label: e.target.value })} maxLength={25} />
                </div>
                <span className="hs-url" title="Page link">{m.url === '/' ? '/ (home)' : m.url}</span>
                <label className="hs-show">
                  <input type="checkbox" className="switch" checked={m.visible} onChange={(e) => setMenu(m.key, { visible: e.target.checked })} aria-label={`Show ${m.label} in the menu`} />
                  <span className={`hs-badge ${m.visible ? 'on' : ''}`}>{m.visible ? 'Shown' : 'Hidden'}</span>
                </label>
              </div>
            ))}
          </div>
        </section>

        <section className="set-card" style={{ '--i': 3 }}>
          <div className="hs-head">
            <span className="hs-chip blue"><SendIcon /></span>
            <div><h2>Button</h2><p>The coloured call-to-action at the right of the menu.</p></div>
          </div>
          <label className="switch-row">
            <span>Show the button<small>The coloured button at the right of the menu.</small></span>
            <input type="checkbox" className="switch" checked={f.cta_enabled} onChange={(e) => setF({ ...f, cta_enabled: e.target.checked })} />
          </label>
          <div className={`row2 hs-fields ${f.cta_enabled ? '' : 'off'}`}>
            <div className="fld">
              <label htmlFor="h-cta">Button text</label>
              <input id="h-cta" value={f.cta_text} onChange={set('cta_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="h-url">Button link</label>
              <input id="h-url" value={f.cta_url} onChange={set('cta_url')} placeholder="/#enquiry or https://..." />
              <span className="hint">A page of this site, like /about, or a full https:// address.</span>
            </div>
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><LayoutTopIcon /> {saving ? 'Saving...' : 'Save header'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
