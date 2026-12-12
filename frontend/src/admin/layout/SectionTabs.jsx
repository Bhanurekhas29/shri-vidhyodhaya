import { NavLink, useNavigate, useLocation } from 'react-router-dom'

// Sections of a page, shown as tabs on the left of the page.
// On small screens the tabs turn into a dropdown above the page.
export default function SectionTabs({ sections, title }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const current = sections.find((s) => pathname.startsWith(s.path))

  return (
    <nav className="sec-tabs" aria-label={`${title} sections`}>
      <p className="sec-tabs-title">{title} sections</p>
      <select className="sec-tabs-select" value={current?.path || ''} onChange={(e) => navigate(e.target.value)} aria-label={`${title} section`}>
        {sections.map((s) => <option key={s.path} value={s.path}>{s.label}</option>)}
      </select>
      <div className="sec-tabs-list">
        {sections.map((s) => (
          <NavLink key={s.path} to={s.path} className="sec-tab">{s.label}</NavLink>
        ))}
      </div>
    </nav>
  )
}
