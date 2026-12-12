import { useLocation } from 'react-router-dom'
import { MENU } from '../config/menu.js'
import '../styles/placeholder.css'

// Temporary page for a menu whose fields are not decided yet
export default function Placeholder() {
  const { pathname } = useLocation()
  const item = MENU.find((m) => pathname.startsWith(m.path))
  const Icon = item?.icon

  return (
    <>
      <div className="page-head">
        <h1>{item?.label}</h1>
        <p>{item?.group}</p>
      </div>
      <div className="ph-card">
        {Icon && <span className="ph-ico"><Icon /></span>}
        <h3>{item?.label} is coming next</h3>
        <p>The fields for this page will be added in the next step.</p>
      </div>
    </>
  )
}
