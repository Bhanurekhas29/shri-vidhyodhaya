import { Link } from 'react-router-dom'
import Reveal from '../home/Reveal.jsx'
import './aboutCta.css'

const CapIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500" /></svg>
const PenIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.500" /><path d="M3 20c0-3.500 2.700-6 6-6M14 19l5-5 2 2-5 5h-2z" /></svg>
const PhoneIc = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" /></svg>
const MailIc = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.500" /><path d="M3 7l9 6 9-6" /></svg>

// Internal links use the router, https links open in a new tab
function Btn({ text, url, cls, icon, arrow }) {
  if (!text) return null
  const inner = <>{icon}{text}{arrow && ' →'}</>
  if (url.startsWith('https://')) return <a className={cls} href={url} target="_blank" rel="noopener noreferrer">{inner}</a>
  if (url.startsWith('/#') || url.startsWith('#')) return <a className={cls} href={url}>{inner}</a>
  return <Link className={cls} to={url}>{inner}</Link>
}

// About "Admissions Open" gradient banner with a child photo. contact = { phone, email } from the site header
export default function AboutCta({ data, contact }) {
  return (
    <Reveal as="section" className="cta" aria-label="Admissions open">
      <div className="cta-card">
        <span className="cta-bubble a" aria-hidden="true" />
        <span className="cta-bubble b" aria-hidden="true" />
        <div className="cta-copy">
          {data.badge && <p className="cta-badge"><CapIcon /> {data.badge}</p>}
          <h2>{data.heading}</h2>
          {data.text && <p className="cta-text">{data.text}</p>}
          <div className="cta-btns">
            <Btn text={data.btn1_text} url={data.btn1_url} cls="cta-btn dark" icon={<PenIcon />} />
            <Btn text={data.btn2_text} url={data.btn2_url} cls="cta-btn light" arrow />
          </div>
          {(contact?.phone || contact?.email) && (
            <div className="cta-contact">
              {contact.phone && <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}><PhoneIc /> {contact.phone}</a>}
              {contact.phone && contact.email && <i aria-hidden="true">·</i>}
              {contact.email && <a href={`mailto:${contact.email}`}><MailIc /> {contact.email}</a>}
            </div>
          )}
        </div>
        {data.photo && <img className="cta-kid" src={data.photo.url} alt={data.photo_alt || ''} loading="lazy" decoding="async" />}
      </div>
    </Reveal>
  )
}
