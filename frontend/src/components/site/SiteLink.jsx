import { Link } from 'react-router-dom'

// Link for admin-set addresses: router link for site pages, normal link for # and https
export default function SiteLink({ url, className, children, label }) {
  if (url.startsWith('https://')) return <a className={className} aria-label={label || undefined} href={url} target="_blank" rel="noopener noreferrer">{children}</a>
  if (url.startsWith('#') || url.startsWith('/#')) return <a className={className} aria-label={label || undefined} href={url}>{children}</a>
  return <Link className={className} aria-label={label || undefined} to={url}>{children}</Link>
}
