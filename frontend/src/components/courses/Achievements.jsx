import Reveal from '../home/Reveal.jsx'
import SiteLink from '../site/SiteLink.jsx'
import { COURSE_ACCENTS } from './courseAccents.js'
import { COURSE_ICONS } from './courseIcons.jsx'
import './achievements.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const SparkIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 4l1.600 4.400L16 10l-4.400 1.600L10 16l-1.600-4.400L4 10l4.400-1.600zM18 14l.9 2.100L21 17l-2.100.9L18 20l-.9-2.100L15 17l2.100-.9z" /></svg>
const CalIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
const MedalIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6" /><path d="M9.500 9l1.800 1.800L14.500 7.500M8 14l-2 7 6-3 6 3-2-7" /></svg>

// Courses "Little Stars, Big Achievements": achievement cards, a button and a note for the chosen class
export default function Achievements({ data }) {
  return (
    <Reveal as="section" className="cac" aria-label="Achievements">
      <header className="cac-head">
        {data.pill && <p className="cac-pill"><SparkIcon /> {data.pill}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.tagline && <p className="cac-tag">{data.tagline}</p>}
        {data.text && <p className="cac-text">{data.text}</p>}
        {data.month && <p className="cac-month"><CalIcon /> {data.month}</p>}
      </header>

      <div className="cac-grid">
        {data.cards.map((c, i) => {
          const Icon = COURSE_ICONS[c.icon]?.Icon
          const a = COURSE_ACCENTS[c.color]
          return (
            <article key={i} className="cac-card" style={{ '--tc': a?.swatch, '--tt': a?.tint, '--d': `${(i % 3) * 120 + Math.floor(i / 3) * 100}ms` }}>
              <div className="cac-ph">
                {c.photo && <img src={c.photo.url} alt={c.alt || c.title} loading="lazy" decoding="async" />}
                {Icon && <span className="cac-ic"><Icon /></span>}
                {c.grade && <span className="cac-grade">{c.grade}</span>}
              </div>
              {c.year && <small>{c.year}</small>}
              <h3>{c.title}</h3>
              {c.text && <p>{c.text}</p>}
            </article>
          )
        })}
      </div>

      {data.btn_text && data.btn_url && <SiteLink url={data.btn_url} className="cac-more">{data.btn_text}</SiteLink>}

      {(data.note_title || data.note_text) && (
        <div className="cac-note">
          <span><MedalIcon /></span>
          <div>
            {data.note_title && <b>{data.note_title}</b>}
            {data.note_text && <p>{data.note_text}</p>}
          </div>
        </div>
      )}
    </Reveal>
  )
}
