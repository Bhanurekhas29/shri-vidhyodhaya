import Reveal from '../home/Reveal.jsx'
import { STEMP_COLORS } from './stemColors.js'
import { PURP_ICONS } from './purposeIcons.jsx'
import './purpose.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

// About "Our Purpose": photo with decorative rings on the left, vision and mission on the right
export default function Purpose({ data }) {
  return (
    <Reveal as="section" className="prp" aria-label="Our purpose">
      <span className="prp-bg r1" aria-hidden="true" />
      <span className="prp-bg r2" aria-hidden="true" />
      <span className="prp-bg sun" aria-hidden="true" />

      <div className="prp-in">
        <div className="prp-art">
          <div className="prp-frame">{data.photo && <img src={data.photo.url} alt={data.photo_alt || ''} loading="lazy" decoding="async" />}</div>
          <span className="prp-ring" aria-hidden="true" />
          <span className="prp-dot" aria-hidden="true" />
        </div>

        <div className="prp-copy">
          {(data.pill_script || data.pill) && <p className="prp-pill">{data.pill_script && <i>{data.pill_script}</i>} {data.pill_script && data.pill && <b aria-hidden="true">•</b>} {data.pill}</p>}
          <h2><Heading text={data.heading} /></h2>
          {data.text && <p className="prp-text">{data.text}</p>}
          <div className="prp-grid">
            {data.items.map((c, i) => {
              const Icon = PURP_ICONS[c.icon]?.Icon || PURP_ICONS.star.Icon
              return (
                <div key={i} className="prp-item" style={{ '--tc': STEMP_COLORS[c.color]?.swatch, '--d': `${i * 110}ms` }}>
                  <span className="prp-ic"><Icon /></span>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Reveal>
  )
}
