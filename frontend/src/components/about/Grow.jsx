import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import SiteLink from '../site/SiteLink.jsx'
import Reveal from '../home/Reveal.jsx'
import { GROW_ICONS, GROW_THEMES } from './growTheme.jsx'
import './grow.css'

const BulbIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.500 10.900c.6.5 1 1.200 1 2.100h5c0-.9.400-1.600 1-2.100A6 6 0 0012 3z" /></svg>

// About "How We Help Children Grow": heading and a grid of coloured cards
export default function Grow({ data }) {
  return (
    <Reveal as="section" className="grw" aria-label="How we help children grow">
      <header className="grw-head">
        {data.label && <p className="grw-pill"><BulbIcon /> {data.label}</p>}
        <h2>{data.heading}</h2>
        {data.text && <p className="grw-text">{data.text}</p>}
      </header>

      <div className="grw-grid">
        {data.cards.map((c, i) => {
          const Icon = GROW_ICONS[c.icon]?.Icon || GROW_ICONS.star.Icon
          return (
            <article key={i} className={`grw-card ${c.theme}`} style={{ '--d': `${(i % 3) * 120}ms`, '--sw': GROW_THEMES[c.theme]?.swatch }}>
              <div className="grw-ph">
                {c.photo && <img src={c.photo.url} alt={c.alt || c.title} loading="lazy" decoding="async" />}
                <span className="grw-ic"><Icon /></span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.btn_text && c.url && <SiteLink url={c.url} className="grw-btn" label={c.aria}>{c.btn_text} <ArrowRightIcon /></SiteLink>}
            </article>
          )
        })}
      </div>
    </Reveal>
  )
}
