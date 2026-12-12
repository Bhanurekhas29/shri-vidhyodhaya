import Reveal from '../home/Reveal.jsx'
import { COURSE_ACCENTS } from './courseAccents.js'
import { COURSE_ICONS } from './courseIcons.jsx'
import './explore.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

// Courses "Play, Explore, Discover & Grow": heading and photo cards for the chosen class
export default function Explore({ data }) {
  if (!data.heading) return null
  return (
    <Reveal as="section" className="cex" aria-label={data.pill || 'Explore'}>
      <header className="cex-head">
        {data.pill && <p className="cex-pill">{data.pill}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.tagline && <p className="cex-tag">{data.tagline}</p>}
        {data.text && <p className="cex-text">{data.text}</p>}
      </header>
      <div className="cex-grid">
        {data.cards.map((c, i) => {
          const Icon = COURSE_ICONS[c.icon]?.Icon
          const a = COURSE_ACCENTS[c.color]
          return (
            <article key={i} className="cex-card" style={{ '--tc': a?.swatch, '--tt': a?.tint, '--d': `${i * 130}ms` }}>
              <div className="cex-ph">
                {c.photo && <img src={c.photo.url} alt={c.alt || c.title} loading="lazy" decoding="async" />}
                {Icon && <span className="cex-ic"><Icon /></span>}
              </div>
              <h3>{c.title}</h3>
              {c.text && <p>{c.text}</p>}
            </article>
          )
        })}
      </div>
    </Reveal>
  )
}
