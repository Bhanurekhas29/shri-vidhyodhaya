// Server times look like "2026-12-08 10:59:02"
const toDate = (s) => new Date(s.replace(' ', 'T'))

// "5 min ago", "2 days ago"
export function timeAgo(s) {
  const sec = Math.max(0, Math.round((Date.now() - toDate(s)) / 1000))
  if (sec < 60) return 'Just now'
  const min = Math.floor(sec / 60)
  if (min < 60) return `${min} min ago`
  const hr = Math.floor(min / 60)
  if (hr < 24) return `${hr} hr ago`
  const day = Math.floor(hr / 24)
  if (day < 7) return `${day} day${day > 1 ? 's' : ''} ago`
  return toDate(s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

// "8 Dec 2026, 10:59 am"
export function fullDate(s) {
  return toDate(s).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })
}

// "RS" from "Ravi Sharma"
export function initials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('')
}
