import Reveal from '../home/Reveal.jsx'
import { STEMP_COLORS } from './stemColors.js'
import './stemSchool.css'

const RobotIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 4v4M9 13v1.500M15 13v1.500M9 17h6" /><circle cx="12" cy="3.500" r="1" /></svg>

// About "STEM Powered School": heading and a row of cream cards with photo, tag and text
export default function StemSchool({ data }) {
  return (
    <Reveal as="section" className="sps" aria-label="STEM powered school">
      <header className="sps-head">
        {data.label && <p className="sps-pill"><RobotIcon /> {data.label}</p>}
        <h2>{data.heading}</h2>
        {data.text && <p className="sps-text">{data.text}</p>}
      </header>

      <div className="sps-grid" style={{ '--n': Math.min(data.cards.length, 4) }}>
        {data.cards.map((c, i) => (
          <article key={i} className="sps-card" style={{ '--d': `${(i % 4) * 110}ms`, '--tc': STEMP_COLORS[c.color]?.swatch }}>
            <div className="sps-ph">{c.photo && <img src={c.photo.url} alt={c.alt || c.title} loading="lazy" decoding="async" />}</div>
            {c.tag && <span className="sps-tag">{c.tag}</span>}
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </Reveal>
  )
}
