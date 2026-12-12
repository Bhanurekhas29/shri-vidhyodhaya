import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import SiteLink from '../site/SiteLink.jsx'
import Reveal from './Reveal.jsx'
import './news.css'

// Home "School Updates": Latest News & Events list
export default function News({ data }) {
  return (
    <Reveal className="nws">
      <span className="nws-blob" aria-hidden="true" />
      {data.label && <p className="nws-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 10v4h3l7 4V6L6 10zM17 9a4 4 0 0 1 0 6M20 6.500a8 8 0 0 1 0 11" /></svg> {data.label}</p>}
      <h2>{data.heading}</h2>
      {data.text && <p className="nws-text">{data.text}</p>}

      <div className="nws-list">
        {data.items.map((c, i) => (
          <article key={i} className={`nws-card ${c.theme}`} style={{ '--d': `${i * 120}ms` }}>
            {c.photo && <img src={c.photo.url} alt={c.alt || c.title} loading="lazy" />}
            <div>
              {c.tag && <span className="nws-tag">{c.tag}</span>}
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {c.url && data.btn_text && <SiteLink url={c.url} className="nws-more" label={c.aria}>{data.btn_text} <ArrowRightIcon /></SiteLink>}
            </div>
          </article>
        ))}
      </div>
    </Reveal>
  )
}
