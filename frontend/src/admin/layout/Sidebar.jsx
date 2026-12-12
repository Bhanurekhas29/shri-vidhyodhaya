import { Fragment, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { SITE_NAME_MAIN, SITE_NAME_SUB, LOGO } from '../../config/site.js'
import { MENU, canAccess } from '../config/menu.js'
import { CloseIcon, GlobeIcon, ChevronDownIcon } from '../components/Icons.jsx'

// Left menu. On small screens it slides in over the page.
export default function Sidebar({ admin, newCount, onClose }) {
  const badges = { new: newCount }
  // Only the pages this admin may use
  const items = MENU.filter((m) => canAccess(admin, m))
  const { pathname } = useLocation()
  // Pages with a dropdown: open when the page is current, or when clicked
  const [openKey, setOpenKey] = useState(null) // path the user toggled
  const [openState, setOpenState] = useState(false)
  const isOpen = (path) => (openKey === path ? openState : pathname.startsWith(path))
  const toggle = (path) => { setOpenKey(path); setOpenState(!isOpen(path)) }

  return (
    <aside className="adm-side" aria-label="Main menu">
      <span className="side-dot d1" />
      <span className="side-dot d2" />
      <span className="side-dot d3" />

      <div className="side-brand">
        <div className="side-logo"><img src={LOGO} alt="" /></div>
        <div className="side-name">
          <b>{SITE_NAME_MAIN}</b>
          <small>{SITE_NAME_SUB}</small>
          <span className="side-tag">Admin Panel</span>
        </div>
        <button className="side-close" onClick={onClose} aria-label="Close menu"><CloseIcon /></button>
      </div>

      <nav className="side-nav">
        {items.map(({ label, path, icon: Icon, badge, group, children, tabs }, i) => (
          <Fragment key={path}>
            {group && group !== items[i - 1]?.group && <p className="side-group">{group}</p>}
            {children && !tabs ? (
              <>
                <button type="button" className={`side-link side-parent ${pathname.startsWith(path) ? 'current' : ''}`} onClick={() => toggle(path)} aria-expanded={isOpen(path)}>
                  <Icon />
                  <span>{label}</span>
                  <ChevronDownIcon />
                </button>
                <div className={`side-sub ${isOpen(path) ? 'open' : ''}`}>
                  <div>
                    {children.map((c) => (
                      <NavLink key={c.path} to={c.path} className="side-link side-child" onClick={onClose} tabIndex={isOpen(path) ? 0 : -1}>
                        <span>{c.label}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              // tabs: true pages have no dropdown; their sections show as tabs beside the page
              <NavLink to={path} className="side-link" onClick={onClose}>
                <Icon />
                <span>{label}</span>
                {badge && badges[badge] > 0 && <em className="side-badge">{badges[badge]}</em>}
              </NavLink>
            )}
            {/* View website sits right under Dashboard */}
            {i === 0 && (
              <a className="side-link site-link" href="/" target="_blank" rel="noopener noreferrer">
                <GlobeIcon />
                <span>View website</span>
              </a>
            )}
          </Fragment>
        ))}
      </nav>
    </aside>
  )
}
