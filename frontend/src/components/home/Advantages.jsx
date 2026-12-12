import { useEffect, useRef, useState } from 'react'
import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import SiteLink from '../site/SiteLink.jsx'
import { ADV_ICONS, ADV_COLORS } from './advantageIcons.jsx'
import './advantages.css'

// *words* between stars are pink, the rest is navy
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

// Home "Our Advantages": heading and a row of coloured cards
export default function Advantages({ data }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  // Animate in when it scrolls into view
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} className={`adv ${shown ? 'in' : ''}`} aria-label="Our advantages">
      <span className="adv-deco d1" aria-hidden="true" />
      <span className="adv-deco d2" aria-hidden="true" />
      <span className="adv-deco d3" aria-hidden="true" />
      <span className="adv-deco d4" aria-hidden="true" />

      <header className="adv-head">
        {data.label && <p className="adv-label">{data.label}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.subtitle && <p className="adv-sub">{data.subtitle}</p>}
      </header>

      <div className="adv-grid">
        {data.cards.map((c, i) => {
          const Icon = (ADV_ICONS[c.icon] || ADV_ICONS.star).Icon
          return (
            <article key={i} className={`adv-card ${c.color}`} style={{ '--c': ADV_COLORS[c.color]?.bg, '--i': i }}>
              <div className="adv-pic">
                {c.photo && <img src={c.photo.url} alt={c.alt || ""} loading="lazy" decoding="async" />}
              </div>
              <span className="adv-ico"><Icon /></span>
              <h3>{c.title}</h3>
              {c.text && <p>{c.text}</p>}
              {data.btn_text && c.url && (
                <SiteLink url={c.url} className="adv-btn" label={c.aria}>{data.btn_text} <ArrowRightIcon /></SiteLink>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
