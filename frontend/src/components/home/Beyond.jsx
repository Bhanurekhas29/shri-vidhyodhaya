import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import SiteLink from '../site/SiteLink.jsx'
import Reveal from './Reveal.jsx'
import { BEYOND_ICONS } from './beyondTheme.jsx'
import './beyond.css'

// Home "Life Beyond Classrooms": orange header with round-top cards
export default function Beyond({ data }) {
  return (
    <Reveal as="section" className="byd" aria-label="Life beyond classrooms">
      <span className="byd-star s1" aria-hidden="true" />
      <span className="byd-star s2" aria-hidden="true" />
      <span className="byd-flower" aria-hidden="true"><i /><i /><i /><i /></span>

      <header className="byd-head">
        {data.label && <p className="byd-label"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 4l1.600 4.400L16 10l-4.400 1.600L10 16l-1.600-4.400L4 10l4.400-1.600zM18 14l.9 2.100L21 17l-2.100.9L18 20l-.9-2.100L15 17l2.100-.9z" /></svg> {data.label}</p>}
        <h2>{data.heading}</h2>
        {data.text && <p className="byd-text">{data.text}</p>}
      </header>

      <div className="byd-body">
      <div className="byd-white" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0 70C160 10 320 0 520 30s420 70 600 30 230-40 320-10V120H0z" fill="#fffdf9" /></svg>
      </div>

      <div className="byd-grid">
        {data.cards.map((c, i) => {
          const Icon = BEYOND_ICONS[c.icon]?.Icon || BEYOND_ICONS.star.Icon
          return (
            <article key={i} className={`byd-card ${c.theme}`} style={{ '--d': `${i * 100}ms` }}>
              <div className="byd-ph">
                {c.photo && <img src={c.photo.url} alt={c.alt || c.title} loading="lazy" />}
                <span className="byd-ic"><Icon /></span>
              </div>
              {c.tag && <p className="byd-tag">{c.tag}</p>}
              <h3>{c.title}</h3>
              <p className="byd-desc">{c.text}</p>
              {c.url && data.btn_text && <SiteLink url={c.url} className="byd-more" label={c.aria}>{data.btn_text} <ArrowRightIcon /></SiteLink>}
            </article>
          )
        })}
      </div>
      </div>
    </Reveal>
  )
}
