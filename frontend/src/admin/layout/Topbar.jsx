import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { MENU } from '../config/menu.js'
import { post } from '../../services/api.js'
import { Avatar } from '../components/Badges.jsx'
import ChangePassword from '../components/ChangePassword.jsx'
import LogoutConfirm from '../components/LogoutConfirm.jsx'
import NotificationBell from '../components/NotificationBell.jsx'
import { MenuIcon, SearchIcon, ChevronDownIcon, LogoutIcon, MailIcon, LockIcon } from '../components/Icons.jsx'

// Top bar: menu button, breadcrumbs, search and profile menu
export default function Topbar({ admin, summary, onSummaryChanged, onMenu }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [profileOpen, setProfileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [pwOpen, setPwOpen] = useState(false)
  const [logoutOpen, setLogoutOpen] = useState(false)
  const profileRef = useRef(null)

  // Breadcrumbs: Admin / Current page
  const current = MENU.find((m) => pathname.startsWith(m.path))
  const sub = current?.children?.find((c) => pathname.startsWith(c.path))
  const crumbs = [
    { label: 'Admin', to: '/admin/dashboard' },
    ...(current?.group ? [{ label: current.group }] : []),
    { label: current?.label || 'Page', ...(sub ? { to: current.path } : {}) },
    ...(sub ? [{ label: sub.label }] : []),
  ]

  // Search box shows the current search when on Enquiries
  const urlQ = pathname.startsWith('/admin/enquiries') ? params.get('q') || '' : ''

  function handleSearch(e) {
    e.preventDefault()
    const q = new FormData(e.currentTarget).get('q').trim()
    navigate(q ? `/admin/enquiries?q=${encodeURIComponent(q)}` : '/admin/enquiries')
    setSearchOpen(false)
  }

  // Close the profile menu on outside click or Escape
  useEffect(() => {
    if (!profileOpen) return
    const onClick = (e) => !profileRef.current?.contains(e.target) && setProfileOpen(false)
    const onKey = (e) => e.key === 'Escape' && setProfileOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [profileOpen])

  async function logout() {
    await post('/auth/logout.php')
    navigate('/admin/login')
  }

  return (
    <>
    <header className={`adm-top ${searchOpen ? 'search-open' : ''}`}>
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu"><MenuIcon /></button>

      <nav className="crumbs" aria-label="Breadcrumb">
        {crumbs.map((c, i) => (
          <span key={c.label} className={i === crumbs.length - 1 ? 'crumb-last' : 'crumb'}>
            {c.to ? <Link to={c.to}>{c.label}</Link> : c.label}
          </span>
        ))}
      </nav>

      <form className="top-search" onSubmit={handleSearch} role="search" key={urlQ}>
        <SearchIcon />
        <input name="q" type="search" defaultValue={urlQ} placeholder="Search enquiries..." aria-label="Search enquiries" />
      </form>

      <button className="icon-btn search-btn" onClick={() => setSearchOpen(!searchOpen)} aria-label="Search"><SearchIcon /></button>

      {admin.permissions.includes('enquiries') && <NotificationBell summary={summary} onChanged={onSummaryChanged} />}

      <div className="profile" ref={profileRef}>
        <button className="profile-btn" onClick={() => setProfileOpen(!profileOpen)} aria-expanded={profileOpen} aria-haspopup="menu">
          <Avatar name={admin.username} />
          <span className="profile-name">{admin.username}</span>
          <span className={`profile-chev ${profileOpen ? 'up' : ''}`}><ChevronDownIcon /></span>
        </button>

        {profileOpen && (
          <div className="profile-menu" role="menu">
            <div className="profile-head">
              <Avatar name={admin.username} />
              <div>
                <b>{admin.username}</b>
                <small><MailIcon /> {admin.email || 'No email set'}</small>
              </div>
            </div>
            <button onClick={() => { setProfileOpen(false); setPwOpen(true) }} role="menuitem"><LockIcon /> Change password</button>
            <button onClick={() => { setProfileOpen(false); setLogoutOpen(true) }} role="menuitem" className="danger"><LogoutIcon /> Log out</button>
          </div>
        )}
      </div>
    </header>
    {pwOpen && <ChangePassword onClose={() => setPwOpen(false)} />}
    {logoutOpen && <LogoutConfirm onConfirm={logout} onClose={() => setLogoutOpen(false)} />}
    </>
  )
}
