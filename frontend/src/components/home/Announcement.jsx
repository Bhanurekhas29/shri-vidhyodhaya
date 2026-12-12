import { useEffect, useRef, useState } from 'react'
import { PhoneIcon, ArrowRightIcon } from '../../admin/components/Icons.jsx'
import SiteLink from '../site/SiteLink.jsx'
import './announcement.css'

// *words* between stars get the highlight colour
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const FlowerIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2.500" /><path d="M12 9.500C10 7 10 4 12 3c2 1 2 4 0 6.500zM14.500 12c2.500-2 5.500-2 6.500 0-1 2-4 2-6.500 0zM12 14.500c2 2.500 2 5.500 0 6.500-2-1-2-4 0-6.500zM9.500 12C7 14 4 14 3 12c1-2 4-2 6.500 0z" /></svg>
const SparkIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 4l1.800 4.700L16.500 10.500 11.800 12.300 10 17l-1.800-4.700L3.500 10.500l4.700-1.800z" /><path d="M18 3v4M16 5h4M19 15v4M17 17h4" /></svg>
const LotusIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5c2 2 3 4 3 6.500S13.500 16 12 17c-1.500-1-3-3-3-5.500S10 7 12 5z" /><path d="M9 12.500C6.500 11.500 4.500 12 3 13c.5 3 3 5 6 5M15 12.500c2.500-1 4.500-.5 6 .5-.5 3-3 5-6 5M5 20h14" /></svg>

// Home announcement: current admission campaign or event
export default function Announcement({ data }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  // Animate in when it scrolls into view
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const phone = data.call_phone.replace(/[^0-9+]/g, '')

  return (
    <section className="an" aria-label="Announcement">
      <div ref={ref} className={`an-card ${shown ? 'in' : ''}`}>
        <span className="an-blob b1" aria-hidden="true" />
        <span className="an-blob b2" aria-hidden="true" />

        <div className="an-main">
          {(data.pill1 || data.pill2) && (
            <div className="an-pills" style={{ '--d': 0 }}>
              {data.pill1 && <span className="an-pill fill"><FlowerIcon /> {data.pill1}</span>}
              {data.pill2 && <span className="an-pill line"><SparkIcon /> {data.pill2}</span>}
            </div>
          )}
          <h2 style={{ '--d': 1 }}><Heading text={data.heading} /></h2>
          {data.tagline && <p className="an-tag" style={{ '--d': 2 }}>{data.tagline}</p>}
          {data.text && <p className="an-text" style={{ '--d': 3 }}>{data.text}</p>}
          {data.tags.length > 0 && (
            <ul className="an-chips" style={{ '--d': 4 }}>
              {data.tags.map((t, i) => <li key={t} className={`c${i % 4}`}>{t}</li>)}
            </ul>
          )}
          {(data.btn_text || data.call_enabled) && (
            <div className="an-btns" style={{ '--d': 5 }}>
              {data.btn_text && <SiteLink url={data.btn_url} className="an-btn main">{data.btn_text} <ArrowRightIcon /></SiteLink>}
              {data.call_enabled && <a className="an-btn call" href={`tel:${phone}`}><PhoneIcon /> {data.call_label} {data.call_phone}</a>}
            </div>
          )}
        </div>

        {data.photo && (
          <figure className="an-photo" style={{ '--d': 2 }}>
            <img src={data.photo.url} alt={data.photo_alt || ""} loading="lazy" decoding="async" />
            {data.photo_caption && <figcaption><LotusIcon /> {data.photo_caption}</figcaption>}
          </figure>
        )}
      </div>
    </section>
  )
}
