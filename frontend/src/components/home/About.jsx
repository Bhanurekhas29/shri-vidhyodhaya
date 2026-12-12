import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import SiteLink from '../site/SiteLink.jsx'
import Reveal from './Reveal.jsx'
import './about.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const CapIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V16c0 1.500 3 3 6 3s6-1.500 6-3v-4.500M22 9v6" /></svg>

// Home "About Our School": welcome text with a round photo
export default function About({ data }) {
  return (
    <Reveal className="abt">
      <span className="abt-star" aria-hidden="true" />
      {data.label && <p className="abt-label"><i /> {data.label}</p>}
      <h2><Heading text={data.heading} /></h2>

      {data.photo && (
        <div className="abt-photo">
          <img src={data.photo.url} alt={data.photo_alt || ""} loading="lazy" />
          {data.badge && <span className="abt-badge"><CapIcon /> {data.badge}</span>}
        </div>
      )}

      {data.text1 && <p className="abt-text">{data.text1}</p>}
      {data.text2 && <p className="abt-text">{data.text2}</p>}
      {data.btn_text && data.btn_url && <SiteLink url={data.btn_url} className="abt-btn">{data.btn_text} <ArrowRightIcon /></SiteLink>}
    </Reveal>
  )
}
