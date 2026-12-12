import { initials } from '../utils/format.js'

const COLORS = ['#E8307A', '#D87848', '#288F88', '#7950C7', '#40B8C2', '#60A848']

// Round avatar with initials (colour depends on the name)
export function Avatar({ name }) {
  const hue = [...name].reduce((n, c) => n + c.charCodeAt(0), 0) % COLORS.length
  return <span className="avatar" style={{ '--c': COLORS[hue] }}>{initials(name)}</span>
}

export function TypeBadge({ type }) {
  return <span className={`badge type-${type}`}>{type === 'admission' ? 'Admission' : 'Contact'}</span>
}

export function StatusBadge({ status }) {
  const label = { new: 'New', read: 'Read' }[status]
  return <span className={`badge status-${status}`}>{label}</span>
}
