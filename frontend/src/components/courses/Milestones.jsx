import Reveal from '../home/Reveal.jsx'
import { COURSE_ICONS } from './courseIcons.jsx'
import './milestones.css'

// *words* between stars are orange
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const SproutIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21v-9M12 12c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2-5-6-5 0 3 2 5 6 5z" /></svg>

// Courses "Developmental Milestones": photo with badges beside numbered cards, for the chosen class
export default function Milestones({ data }) {
  const BadgeIcon = COURSE_ICONS[data.badge_icon]?.Icon
  return (
    <Reveal as="section" className="cml" aria-label={data.pill || 'Milestones'}>
      <div className="cml-in">
        <div className="cml-pic">
          {data.photo && <div className="cml-frame"><img src={data.photo.url} alt={data.photo_alt || ''} loading="lazy" decoding="async" /></div>}
          {(data.badge_title || data.badge_text) && (
            <div className="cml-badge">
              {BadgeIcon && <span><BadgeIcon /></span>}
              <div>
                {data.badge_title && <b>{data.badge_title}</b>}
                {data.badge_text && <small>{data.badge_text}</small>}
              </div>
            </div>
          )}
          {data.values.length > 0 && (
            <ul className="cml-vals">
              {data.values.map((v, i) => {
                const Icon = COURSE_ICONS[v.icon]?.Icon
                return <li key={i} style={{ '--d': `${i * 140}ms` }}>{Icon && <Icon />}<span>{v.label}</span></li>
              })}
            </ul>
          )}
        </div>

        <div className="cml-copy">
          {data.pill && <p className="cml-pill"><SproutIcon /> {data.pill}</p>}
          <h2><Heading text={data.heading} /></h2>
          {data.text && <p className="cml-text">{data.text}</p>}
          <ol className="cml-list">
            {data.cards.map((c, i) => (
              <li key={i} style={{ '--d': `${i * 140}ms` }}>
                <span className="cml-no">{i + 1}</span>
                <div>
                  <h3>{c.title}</h3>
                  {c.text && <p>{c.text}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Reveal>
  )
}
