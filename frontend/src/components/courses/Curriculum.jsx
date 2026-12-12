import Reveal from '../home/Reveal.jsx'
import { COURSE_COLORS } from './courseColors.js'
import { COURSE_ICONS } from './courseIcons.jsx'
import './curriculum.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const CapIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V16c0 1.500 3 3 6 3s6-1.500 6-3v-4.500M22 9v6" /></svg>

// Courses "core curriculum": heading and coloured learning cards for the chosen class
export default function Curriculum({ data }) {
  return (
    <Reveal as="section" className="ccu" id="curriculum" aria-label="Core curriculum">
      <header className="ccu-head">
        {data.pill && <p className="ccu-pill"><CapIcon /> {data.pill}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.text && <p className="ccu-text">{data.text}</p>}
      </header>

      <div className="ccu-grid">
        {data.cards.map((c, i) => {
          const Icon = COURSE_ICONS[c.icon]?.Icon
          return (
            <article key={i} className="ccu-card" style={{ '--tc': COURSE_COLORS[c.color]?.swatch, '--d': `${(i % 3) * 130}ms` }}>
              {c.photo && (
                <div className="ccu-ph">
                  <img src={c.photo.url} alt={c.alt || c.title} loading="lazy" decoding="async" />
                  {Icon && <span className="ccu-ic"><Icon /></span>}
                </div>
              )}
              <h3>{c.title}</h3>
              {c.text && <p>{c.text}</p>}
              {c.tag && <small>{c.tag}</small>}
            </article>
          )
        })}
      </div>
    </Reveal>
  )
}
