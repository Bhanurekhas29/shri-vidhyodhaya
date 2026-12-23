import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { LOGO } from '../../config/site.js'
import { PinIcon, PhoneIcon, MailIcon, ClockIcon, CalendarIcon, ChevronRightIcon } from '../../admin/components/Icons.jsx'
import LegalPopup, { LEGAL_LINKS } from './LegalPopup.jsx'
import './site-footer.css'

const YEAR = new Date().getFullYear()

// Wavy shape twice as wide as the screen so it can slide sideways without a gap.
// seg = length of one hump or dip, amp = wave height, base = middle line
function wavePath(seg, amp, base) {
  let d = `M0 ${base} Q${seg / 2} ${base - amp * 2} ${seg} ${base}`
  for (let x = seg * 2; x <= 2880; x += seg) d += ` T${x} ${base}`
  return `${d} V100 H0Z`
}

// Brand-coloured social icons
const SOCIAL = {
  facebook: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1877f2" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.900V12h3.400l-.5 3.500h-2.900v8.400A12 12 0 0 0 24 12z" /></svg>,
  instagram: (id) => <svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id={id} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#f9a03c" /><stop offset=".5" stopColor="#d01f68" /><stop offset="1" stopColor="#7950c7" /></linearGradient></defs><g fill="none" stroke={`url(#${id})`} strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></g><circle cx="17.500" cy="6.500" r="1.300" fill="#d01f68" /></svg>,
  youtube: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#ff0000" d="M23.500 6.200a3 3 0 0 0-2.100-2.100C19.500 3.600 12 3.600 12 3.600s-7.500 0-9.400.5A3 3 0 0 0 .5 6.200C0 8.100 0 12 0 12s0 3.900.5 5.800a3 3 0 0 0 2.100 2.100c1.900.5 9.400.5 9.400.5s7.500 0 9.400-.5a3 3 0 0 0 2.100-2.100c.5-1.900.5-5.800.5-5.800s0-3.900-.5-5.800z" /><path fill="#fff" d="M9.600 15.600V8.400l6.200 3.600z" /></svg>,
  google: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285f4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.6c2.1-1.9 3.3-4.8 3.3-8.1z" /><path fill="#34a853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.300 1.1-3.700 1.1-2.900 0-5.300-1.900-6.200-4.600H2.100v2.900A11 11 0 0 0 12 23z" /><path fill="#fbbc05" d="M5.800 14a6.600 6.600 0 0 1 0-4.200V6.900H2.100a11 11 0 0 0 0 10z" /><path fill="#ea4335" d="M12 5.400c1.600 0 3.100.6 4.200 1.6l3.200-3.200A11 11 0 0 0 2.100 6.900l3.700 2.900C6.700 7.200 9.100 5.400 12 5.400z" /></svg>,
  whatsapp: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1fa855" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2z" /><path fill="#fff" d="M8.500 7.300c.3 0 .5 0 .7.500l.9 2.100c.1.2 0 .4-.1.6l-.6.700c.8 1.500 2 2.700 3.600 3.400l.7-.8c.2-.2.4-.2.6-.1l2 1c.2.1.3.3.3.500 0 1-.9 1.900-1.900 2-1 .2-3.200-.2-5.200-2.100-1.800-1.700-2.600-3.700-2.400-4.900.2-1.300.9-2.900 1.400-2.900z" /></svg>,
  x: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#111" d="M18.200 2.500h3.300l-7.200 8.200 8.500 11.3h-6.700l-5.200-6.800-6 6.800H1.600l7.700-8.800L1.200 2.500H8l4.700 6.200zm-1.200 17.500h1.800L7.100 4.400H5.1z" /></svg>,
  linkedin: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#0a66c2" d="M20.400 2H3.600C2.700 2 2 2.700 2 3.600v16.800c0 .9.7 1.6 1.6 1.6h16.800c.9 0 1.600-.7 1.600-1.6V3.600c0-.9-.7-1.6-1.6-1.6zM8 19H5V9.5h3zM6.500 8.200a1.7 1.7 0 1 1 0-3.500 1.7 1.7 0 0 1 0 3.500zM19 19h-3v-4.600c0-1.100 0-2.5-1.500-2.5s-1.800 1.200-1.800 2.4V19h-3V9.5h2.9v1.3c.4-.8 1.4-1.5 2.8-1.5 3 0 3.600 2 3.600 4.5z" /></svg>,
  other: () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="#3f7f2c" strokeWidth="2" strokeLinecap="round" d="M10 14a4 4 0 0 0 6 .5l3-3a4 4 0 0 0-5.700-5.700l-1.600 1.600M14 10a4 4 0 0 0-6-.5l-3 3a4 4 0 0 0 5.700 5.700l1.600-1.600" /></svg>,
}

// Pick the icon from the link first, then from the title typed in the admin
const SOCIAL_MATCH = [
  ['whatsapp', /wa\.me|whatsapp/],
  ['facebook', /facebook\.|fb\.(com|watch|me)|facebook/],
  ['instagram', /instagram/],
  ['youtube', /youtu\.?be|youtube/],
  ['linkedin', /linkedin|lnkd\.in/],
  ['x', /twitter|\/\/(www\.)?x\.com/],
  ['google', /google|g\.page|g\.co\/|goo\.gl/],
]
const socialKind = ({ url, label }) => {
  const find = (text) => SOCIAL_MATCH.find(([, re]) => re.test(text.toLowerCase()))
  return (find(url) || find(label) || ['other'])[0]
}

// Link: router link for site pages, normal link for / # and https addresses
function FLink({ url, className, children }) {
  if (url.startsWith('https://')) return <a className={className} href={url} target="_blank" rel="noopener noreferrer">{children}</a>
  if (url.startsWith('#') || url.startsWith('/#')) return <a className={className} href={url}>{children}</a>
  return <Link className={className} to={url}>{children}</Link>
}

// Website footer: about, quick links, contact, social, copyright and credit
export default function SiteFooter({ brand, header, footer, legals }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  const [legal, setLegal] = useState('')

  // Fade the columns in when the footer comes into view
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const socials = (footer.socials || []).filter((l) => l.url)
  const hasContact = footer.phone || footer.email || footer.address

  return (
    <footer ref={ref} className={`sf ${shown ? 'in' : ''}`} id="footer">
      {/* Two moving waves above the footer: a light green one behind and the main green one in front */}
      <div className="sf-waves" aria-hidden="true">
        <svg className="sf-w-back" viewBox="0 0 2880 100" preserveAspectRatio="none"><path d={wavePath(360, 24, 52)} /></svg>
        <svg className="sf-w-front" viewBox="0 0 2880 100" preserveAspectRatio="none"><path d={wavePath(720, 28, 68)} /></svg>
      </div>

      <div className="sf-grid">
        <div className="sf-col sf-about" style={{ '--d': 0 }}>
          <div className="sf-brand">
            <span className="sf-logo"><img src={brand.footer_logo || LOGO} alt="" /></span>
            <div>
              <b>{header.name_main}</b>
              <small>{header.name_sub}</small>
            </div>
          </div>
          {footer.about && <p>{footer.about}</p>}
      {socials.length > 0 && (
        <div className="sf-social" aria-label="Social pages">
          {socials.map((l, i) => (
            <a key={i} href={l.url} target="_blank" rel="noopener noreferrer" title={l.label} aria-label={`${header.name_main} on ${l.label}`}>{SOCIAL[socialKind(l)](`sf-ig-${i}`)}</a>
          ))}
        </div>
      )}
        </div>

        {footer.links.length > 0 && (
          <nav className="sf-col" style={{ '--d': 1 }} aria-label="Quick links">
            <h3>Quick Links</h3>
            <ul>
              {footer.links.map((l, i) => (
                <li key={i}><FLink url={l.url} className="sf-link"><ChevronRightIcon /> {l.label}</FLink></li>
              ))}
            </ul>
          </nav>
        )}

        {hasContact && (
          <div className="sf-col" style={{ '--d': 2 }}>
            <h3>Contact Us</h3>
            <ul className="sf-contact">
              {footer.phone && <li><PhoneIcon /><a href={`tel:${footer.phone.replace(/[^0-9+]/g, '')}`}>{footer.phone}</a></li>}
              {footer.email && <li><MailIcon /><a href={`mailto:${footer.email}`}>{footer.email}</a></li>}
              {footer.address && <li><PinIcon /><span>{footer.address}</span></li>}
            </ul>
          </div>
        )}

        <div className="sf-col" style={{ '--d': 3 }}>
          <h3>Follow Us</h3>
          {footer.follow_text && <p>{footer.follow_text}</p>}
          {footer.hours_enabled && (
            <div className="sf-hours">
              <b><ClockIcon /> {footer.hours_title}</b>
              {footer.hours_line1 && <span>{footer.hours_line1}</span>}
              {footer.hours_line2 && <span>{footer.hours_line2}</span>}
            </div>
          )}
          {footer.tour_enabled && footer.tour_text && (
            <FLink url={footer.tour_url} className="sf-btn"><CalendarIcon /> {footer.tour_text}</FLink>
          )}
        </div>
      </div>

      <div className="sf-bottom">
        <p>© {YEAR} {footer.copyright}</p>
        <div className="sf-bl">
          {footer.bottom_links.map((l, i) => LEGAL_LINKS[l.url]
            ? <button type="button" key={i} className="sf-blink" onClick={() => setLegal(l.url)}>{l.label}</button>
            : <FLink key={i} url={l.url} className="sf-blink">{l.label}</FLink>)}
          {footer.bottom_note && <span className="sf-note">{footer.bottom_note}</span>}
        </div>
      </div>

      {brand.credit_enabled && (
        <div className="sf-credit">
          Designed &amp; Developed by <a href="https://vetriitsystems.com/" target="_blank" rel="noopener noreferrer">Vetri IT Systems</a>
        </div>
      )}
      {legal && <LegalPopup id={legal} legal={legals} onClose={() => setLegal('')} />}
    </footer>
  )
}
