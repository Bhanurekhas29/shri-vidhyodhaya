import Reveal from '../home/Reveal.jsx'
import { COURSE_ACCENTS } from './courseAccents.js'
import { COURSE_ICONS } from './courseIcons.jsx'
import './literacy.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const MicIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0014 0M12 18v3" /></svg>

// Courses "Language & Literacy": text and small cards beside a big photo, for the chosen class
export default function Literacy({ data, flip = false, stack = false }) {
  if (!data.heading) return null
  const NoteIcon = COURSE_ICONS[data.note_icon]?.Icon
  return (
    <Reveal as="section" className={`clt${flip ? ' clt-flip' : ''}${stack ? ' clt-stack' : ''}`} aria-label={data.pill || 'Learning focus'}>
      <div className="clt-in">
        <div className="clt-copy">
          {data.pill && <p className="clt-pill"><MicIcon /> {data.pill}</p>}
          <h2><Heading text={data.heading} /></h2>
          {data.text && <p className="clt-text">{data.text}</p>}

          <div className="clt-grid">
            {data.cards.map((c, i) => {
              const Icon = COURSE_ICONS[c.icon]?.Icon
              const a = COURSE_ACCENTS[c.color]
              return (
                <article key={i} className="clt-card" style={{ '--tc': a?.swatch, '--tt': a?.tint, '--d': `${(i % 2) * 120 + Math.floor(i / 2) * 120}ms` }}>
                  <h3>{Icon && <Icon />} {c.title}</h3>
                  {c.text && <p>{c.text}</p>}
                </article>
              )
            })}
          </div>
        </div>

        <div className="clt-pic">
          {data.photo && <div className="clt-frame"><img src={data.photo.url} alt={data.photo_alt || ''} loading="lazy" decoding="async" /></div>}
          {(data.note_title || data.note_text) && (
            <div className="clt-note">
              {NoteIcon && <span><NoteIcon /></span>}
              <div>
                {data.note_title && <b>{data.note_title}</b>}
                {data.note_text && <small>{data.note_text}</small>}
              </div>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  )
}
