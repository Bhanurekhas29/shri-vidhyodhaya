import Reveal from '../home/Reveal.jsx'
import { COURSE_ACCENTS } from './courseAccents.js'
import { COURSE_ICONS } from './courseIcons.jsx'
import './create.css'

// Courses "Little Hands, Wonderful Creations": heading, small cards and a wide photo for the chosen class
export default function Create({ data }) {
  if (!data.heading) return null
  return (
    <Reveal as="section" className="ccr" aria-label={data.pill || 'Creations'}>
      <header className="ccr-head">
        {data.pill && <p className="ccr-pill">{data.pill}</p>}
        <h2>{data.heading}</h2>
        {data.text && <p className="ccr-text">{data.text}</p>}
      </header>
      <div className="ccr-grid">
        {data.cards.map((c, i) => {
          const Icon = COURSE_ICONS[c.icon]?.Icon
          const a = COURSE_ACCENTS[c.color]
          return (
            <article key={i} className="ccr-card" style={{ '--tc': a?.swatch, '--tt': a?.tint, '--d': `${i * 110}ms` }}>
              {Icon && <span className="ccr-ic"><Icon /></span>}
              <h3>{c.title}</h3>
              {c.text && <p>{c.text}</p>}
              {c.tag && <small>{c.tag}</small>}
            </article>
          )
        })}
      </div>
      {data.photo && <div className="ccr-photo"><img src={data.photo.url} alt={data.photo_alt || ''} loading="lazy" decoding="async" /></div>}
    </Reveal>
  )
}
