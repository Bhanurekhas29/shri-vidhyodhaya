import Reveal from './Reveal.jsx'
import { CAMPUS_ICONS } from './campusTheme.jsx'
import './campus.css'

// *words* between stars are orange
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

// Home "Our Nurturing Campus": yellow band with feature boxes
export default function Campus({ data }) {
  return (
    <Reveal as="section" className="cmp" aria-label="Our nurturing campus">
      {/* Smiling sun: the rays spin slowly */}
      <svg className="cmp-sun" viewBox="0 0 64 64" aria-hidden="true">
        <g className="cmp-rays" stroke="#f6a623" strokeWidth="2.600" strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M32 4v7" transform={`rotate(${a} 32 32)`} />)}
        </g>
        <circle cx="32" cy="32" r="13" fill="#fde06a" />
        <circle cx="27.500" cy="30" r="1.400" fill="#8a5a00" /><circle cx="36.500" cy="30" r="1.400" fill="#8a5a00" />
        <path d="M26.500 35.500q5.500 4.500 11 0" fill="none" stroke="#8a5a00" strokeWidth="1.600" strokeLinecap="round" />
      </svg>
      {/* Dotted path with a pink dot that drifts side to side */}
      <svg className="cmp-arc" viewBox="0 0 110 40" aria-hidden="true">
        <path d="M3 34C30 6 62 2 100 30" fill="none" stroke="#f6b73c" strokeWidth="2.500" strokeLinecap="round" strokeDasharray="1 7" />
        <circle cx="104" cy="22" r="4" fill="#f0568c" />
      </svg>
      <span className="cmp-star" aria-hidden="true" />

      <header className="cmp-head">
        {data.label && <p className="cmp-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900l2.100 2.100M17 17l2.100 2.100M4.900 19.100L7 17M17 7l2.100-2.100" /></svg> {data.label}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.text && <p className="cmp-text">{data.text}</p>}
      </header>

      <div className="cmp-grid">
        {data.items.map((c, i) => {
          const Icon = CAMPUS_ICONS[c.icon]?.Icon || CAMPUS_ICONS.star.Icon
          return (
            <article key={i} className={`cmp-card ${c.theme}`} style={{ '--d': `${i * 130}ms` }}>
              <span className="cmp-ic"><Icon /></span>
              {data.tag && <span className="cmp-no">{data.tag} {String(i + 1).padStart(2, '0')}</span>}
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          )
        })}
      </div>
      {/* Wavy white edge at the bottom of the yellow band */}
      <svg className="cmp-wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30c220-26 440-30 680-12s500 24 760-6v58H0z" fill="#fff" /></svg>
    </Reveal>
  )
}
