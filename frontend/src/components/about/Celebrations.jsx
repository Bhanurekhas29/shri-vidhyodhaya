import Reveal from '../home/Reveal.jsx'
import { STEMP_COLORS } from './stemColors.js'
import './celebrations.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const SparkSvg = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 4l1.600 4.400L16 10l-4.400 1.600L10 16l-1.600-4.400L4 10l4.400-1.600zM18 14l.9 2.100L21 17l-2.100.9L18 20l-.9-2.100L15 17l2.100-.9z" /></svg>

// About "Life & Celebrations": staggered event cards and a pink ribbon
export default function Celebrations({ data }) {
  return (
    <Reveal as="section" className="cel" aria-label="Life and celebrations">
      <span className="cel-deco cloud" aria-hidden="true" />
      <span className="cel-deco flower" aria-hidden="true"><i /><i /><i /><i /></span>
      <span className="cel-deco plus" aria-hidden="true">+</span>
      <span className="cel-deco star" aria-hidden="true" />

      <header className="cel-head">
        <span className="cel-bar" aria-hidden="true" />
        {data.label && <p className="cel-pill"><i /> {data.label}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.text && <p className="cel-text">{data.text}</p>}
      </header>

      <div className="cel-grid">
        {data.cards.map((c, i) => (
          <article key={i} className="cel-card" style={{ '--tc': STEMP_COLORS[c.color]?.swatch, '--d': `${(i % 3) * 140}ms` }}>
            <div className="cel-ph">
              {c.photo && <img src={c.photo.url} alt={c.alt || c.title} loading="lazy" decoding="async" />}
              {c.tag && <span className="cel-tag">{c.tag}</span>}
            </div>
            <h3>{c.title}</h3>
            {c.subtitle && <small>{c.subtitle}</small>}
            <p>{c.text}</p>
          </article>
        ))}
      </div>

      {(data.ribbon_bold || data.ribbon_text) && (
        <p className="cel-ribbon"><SparkSvg /> {data.ribbon_bold && <b>{data.ribbon_bold}</b>} {data.ribbon_bold && data.ribbon_text && <i aria-hidden="true">•</i>} <span>{data.ribbon_text}</span></p>
      )}
    </Reveal>
  )
}
