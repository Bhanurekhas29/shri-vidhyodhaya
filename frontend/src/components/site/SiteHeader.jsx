import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { LOGO } from '../../config/site.js'
import { PinIcon, PhoneIcon, MailIcon, MenuIcon, CloseIcon, ArrowRightIcon } from '../../admin/components/Icons.jsx'
import './site-header.css'

// Website header: top bar, logo + name, menu and the enquiry button.
// preview=true is used inside the admin (nothing is clickable there).
export default function SiteHeader({ brand, header, preview = false }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Add a shadow once the page is scrolled
  useEffect(() => {
    if (preview) return
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [preview])

  const items = header.menu.filter((m) => m.visible)
  const hasTop = header.top_enabled && (header.address || header.phone || header.email)
  const close = () => setOpen(false)

  // Menu link: a router link on the live site, plain text in the preview
  const navItem = (m, i) =>
    preview ? (
      <span key={m.key} className={`sh-link ${i === 0 ? 'active' : ''}`}>{m.label}</span>
    ) : (
      <NavLink key={m.key} to={m.url} end={m.url === '/'} className="sh-link" onClick={close}>{m.label}</NavLink>
    )

  // Button: stays on the site for / links, opens a new tab for https links
  const cta = header.cta_enabled && header.cta_text && (
    preview || header.cta_url.startsWith('#') || header.cta_url.startsWith('/#') || header.cta_url.startsWith('https://')
      ? <a className="sh-cta" href={preview ? undefined : header.cta_url} {...(header.cta_url.startsWith('https://') && !preview ? { target: '_blank', rel: 'noopener noreferrer' } : {})} onClick={close}>{header.cta_text} <ArrowRightIcon /></a>
      : <Link className="sh-cta" to={header.cta_url} onClick={close}>{header.cta_text} <ArrowRightIcon /></Link>
  )

  return (
    <header className={`sh ${preview ? 'sh-preview' : ''} ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
      {hasTop && (
        <div className="sh-top">
          <div className="sh-wrap">
            {header.address && <span className="sh-info sh-addr"><PinIcon /> {header.address}</span>}
            <span className="sh-contact">
              {header.phone && (
                <a className="sh-info" href={preview ? undefined : `tel:${header.phone.replace(/[^+\d]/g, '')}`}><PhoneIcon /> {header.phone}</a>
              )}
              {header.phone && header.email && <i className="sh-sep" aria-hidden="true" />}
              {header.email && (
                <a className="sh-info" href={preview ? undefined : `mailto:${header.email}`}><MailIcon /> {header.email}</a>
              )}
            </span>
          </div>
        </div>
      )}

      <div className="sh-main">
        <div className="sh-wrap">
          {preview ? <span className="sh-brand"><Brand brand={brand} header={header} /></span> : <Link to="/" className="sh-brand" onClick={close}><Brand brand={brand} header={header} /></Link>}

          <nav className="sh-nav" aria-label="Main menu">{items.map(navItem)}</nav>
          <div className="sh-cta-wrap">{cta}</div>

          <button type="button" className="sh-burger" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile menu panel */}
        <div className="sh-panel">
          <nav aria-label="Mobile menu">{items.map(navItem)}</nav>
          {cta}
        </div>
      </div>
    </header>
  )
}

// Logo with the school name (big) and tagline (small) under it
function Brand({ brand, header }) {
  return (
    <>
      <img className="sh-logo" src={brand.header_logo || LOGO} alt="Shri Vidhyodhaya Nursery & Primary School logo, school in Villupuram" />
      <span className="sh-name">
        <b>{header.name_main}</b>
        {header.name_sub && <small>{header.name_sub}</small>}
      </span>
    </>
  )
}
