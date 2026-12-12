import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import SiteLink from '../site/SiteLink.jsx'
import Reveal from './Reveal.jsx'
import './admission.css'

// *words* between stars are yellow
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const Owl = () => (
  <svg className="admo-owl" viewBox="0 0 48 56" aria-hidden="true">
    <path d="M24 2l14 6-14 6L10 8z" fill="#1c2c4b" />
    <ellipse cx="24" cy="32" rx="17" ry="20" fill="#2f6fd0" />
    <ellipse cx="24" cy="38" rx="10" ry="12" fill="#fbe3b0" />
    <circle cx="16" cy="25" r="7.500" fill="#fff" /><circle cx="32" cy="25" r="7.500" fill="#fff" />
    <circle cx="16" cy="26" r="3.500" fill="#1c2c4b" /><circle cx="32" cy="26" r="3.500" fill="#1c2c4b" />
    <path d="M21 31l3 5 3-5z" fill="#f59e0b" />
  </svg>
)
const Check = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.500" /><path d="M7.500 12.500l3 3 6-6.500" /></svg>
const Cap = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V16c0 1.500 3 3 6 3s6-1.500 6-3v-4.500M22 9v6" /></svg>
const Medal = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="15" r="5" /><path d="M8.500 11L6 3h5l1 4 1-4h5l-2.500 8" /></svg>

const PhoneIc = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
const MailIc = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></svg>

// "Admissions Open": big coral banner with a child photo.
// contact ({ phone, email }) adds call and mail links under the buttons (used on the About page)
export default function Admission({ data, contact }) {
  return (
    <Reveal as="section" className="admo" aria-label="Admissions open">
      <div className="admo-card" id="admissions">
        <span className="admo-star s1" aria-hidden="true" />
        <span className="admo-star s2" aria-hidden="true" />
        <span className="admo-star s3" aria-hidden="true" />

        <div className="admo-copy">
          {data.label && <p className="admo-label"><Owl /> {data.label}</p>}
          <h2><Heading text={data.heading} /></h2>
          {data.text && <p className="admo-text">{data.text}</p>}
          {data.features.length > 0 && <ul className="admo-ticks">{data.features.map((t, i) => <li key={i}><Check /> {t}</li>)}</ul>}
          <div className="admo-btns">
            {data.btn1_text && data.btn1_url && <SiteLink url={data.btn1_url} className="admo-b1">{data.btn1_text} <ArrowRightIcon /></SiteLink>}
            {data.btn2_text && data.btn2_url && <SiteLink url={data.btn2_url} className="admo-b2"><Cap /> {data.btn2_text}</SiteLink>}
          </div>
          {(contact?.phone || contact?.email) && (
            <div className="admo-contact">
              {contact.phone && <a href={`tel:${contact.phone.replace(/[^+\d]/g, '')}`}><PhoneIc /> {contact.phone}</a>}
              {contact.email && <a href={`mailto:${contact.email}`}><MailIc /> {contact.email}</a>}
            </div>
          )}
        </div>

        {data.photo && (
          <div className="admo-pic">
            <div className="admo-blob"><img src={data.photo.url} alt={data.photo_alt || ""} loading="lazy" /></div>
            {data.float_tag && <span className="admo-float"><Cap /> {data.float_tag}</span>}
            {data.bottom_tag && <span className="admo-bottom"><Medal /> {data.bottom_tag}</span>}
          </div>
        )}
      </div>
    </Reveal>
  )
}
