import { useCallback, useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { api } from '../../services/api.js'
import { MENU, canAccess, canEdit } from '../config/menu.js'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
import SectionTabs from './SectionTabs.jsx'
import '../styles/layout.css'

// Frame for all admin pages (needs login)
export default function AdminLayout() {
  const { pathname } = useLocation()
  const [admin, setAdmin] = useState(undefined) // undefined = checking, null = not logged in
  const [summary, setSummary] = useState({ count: 0, latest: [] })
  const [menuOpen, setMenuOpen] = useState(false)

  // Tab title
  useEffect(() => { document.title = 'Admin Panel | Shri Vidhyodhaya' }, [])

  // Check login once
  useEffect(() => {
    api('/auth/check.php').then((r) => setAdmin(r.loggedIn ? r.admin : null))
  }, [])

  // New enquiries for the sidebar badge and the bell: load now, then check every 30 seconds.
  // Pages call setNewCount to refresh it right after they change an enquiry.
  const refreshSummary = useCallback(() => {
    return api('/admin/summary.php').then((r) => {
      if (r.new_count !== undefined) setSummary({ count: r.new_count || 0, latest: r.latest || [] })
    })
  }, [])
  useEffect(() => {
    if (!admin) return
    refreshSummary()
    const timer = setInterval(refreshSummary, 30000)
    return () => clearInterval(timer)
  }, [admin, refreshSummary])

  // Stop the page behind from scrolling while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  if (admin === undefined) return <div className="guard-loading"><span className="spinner dark" /></div>
  if (admin === null) return <Navigate to="/admin/login" replace />

  // Send the admin to the dashboard if this page is not allowed
  const page = MENU.find((m) => pathname.startsWith(m.path))
  if (page && !canAccess(admin, page)) return <Navigate to="/admin/dashboard" replace />

  const viewOnly = !!page && !canEdit(admin, page)

  return (
    <div className={`adm ${menuOpen ? 'menu-open' : ''}`}>
      <Sidebar admin={admin} newCount={summary.count} onClose={() => setMenuOpen(false)} />
      <div className="adm-overlay" onClick={() => setMenuOpen(false)} />

      <div className="adm-main">
        <Topbar admin={admin} summary={summary} onSummaryChanged={refreshSummary} onMenu={() => setMenuOpen(true)} />
        <main className={`adm-content ${page?.tabs ? 'has-tabs' : ''}`} key={pathname}>
          {page?.tabs && <SectionTabs sections={page.children} title={page.label} />}
          <div className="adm-page">
            {viewOnly && <p className="view-only-note" role="status">You can view this page but not make changes.</p>}
            {/* A disabled fieldset switches off every field and button inside it; the Enquiries page keeps its search and filters working */}
            <fieldset className="view-only" disabled={viewOnly && !pathname.startsWith('/admin/enquiries')}>
              <Outlet context={{ admin, setNewCount: refreshSummary }} />
            </fieldset>
          </div>
        </main>
      </div>
    </div>
  )
}
