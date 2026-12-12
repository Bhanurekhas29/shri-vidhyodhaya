import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import SiteLink from '../site/SiteLink.jsx'
import Reveal from './Reveal.jsx'
import { CHAMP_ICONS } from './champIcons.jsx'
import './champions.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

// Home "Our Little Champions": pink band with staggered arch photos
export default function Champions({ data }) {
  return (
    <Reveal as="section" className="chp" aria-label="Our little champions">
      <span className="chp-spark s1" aria-hidden="true" />
      <span className="chp-spark s2" aria-hidden="true" />
      <span className="chp-spark s3" aria-hidden="true" />

      <header className="chp-head">
        {data.label && <p className="chp-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" /></svg> {data.label}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.text && <p className="chp-text">{data.text}</p>}
        {data.btn_text && data.btn_url && <SiteLink url={data.btn_url} className="chp-btn">{data.btn_text} <ArrowRightIcon /></SiteLink>}
        <svg className="chp-curl" viewBox="0 0 90 30" aria-hidden="true"><path d="M86 6C60 4 30 10 6 22M6 22l10-9M6 22l12 3" fill="none" stroke="#1c2c4b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </header>

      <div className="chp-grid">
        {data.items.map((c, i) => {
          const Icon = CHAMP_ICONS[c.icon]?.Icon || CHAMP_ICONS.star.Icon
          return (
            <figure key={i} className="chp-item" style={{ '--d': `${i * 120}ms` }}>
              <div className="chp-ph">{c.photo && <img src={c.photo.url} alt={c.alt || c.caption} loading="lazy" />}</div>
              <figcaption><Icon /> {c.caption}</figcaption>
            </figure>
          )
        })}
      </div>
    </Reveal>
  )
}
