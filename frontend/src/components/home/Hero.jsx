import { useEffect, useState } from 'react'
import SiteLink from '../site/SiteLink.jsx'
import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import { COURSE_ICONS } from '../courses/courseIcons.jsx'
import { neonOf } from './heroChips.js'
import './hero.css'

// Heading text: *words* between stars get the highlight colour, a | starts a new line
function Heading({ text }) {
  return text.split('|').map((line, n) => (
    <span key={n} className="hero-line">
      {line.trim().split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}
    </span>
  ))
}

const CapIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500" /></svg>
const SparkIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 4l1.800 4.700L16.500 10.500 11.800 12.300 10 17l-1.800-4.700L3.500 10.500l4.700-1.800z" /><path d="M18 3v4M16 5h4M19 15v4M17 17h4" /></svg>
const BotIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 4v4M9 13v1.500M15 13v1.500M9 17h6M2 13v3M22 13v3" /><circle cx="12" cy="3.500" r="1" /></svg>

// Home hero: picture carousel behind the text (no dots or arrows)
export default function Hero({ hero }) {
  const [active, setActive] = useState(0)
  const count = hero.images.length

  // Change the picture on its own
  useEffect(() => {
    if (count < 2) return
    const t = setInterval(() => setActive((a) => (a + 1) % count), hero.seconds * 1000)
    return () => clearInterval(t)
  }, [count, hero.seconds])

  return (
    <section className="hero" aria-label="Welcome">
      <div className="hero-bg">
        {hero.images.map((im, i) => (
          <img key={im.file} src={im.url} alt={im.alt || ""} className={i === active ? 'on' : ''} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" fetchPriority={i === 0 ? 'high' : 'auto'} />
        ))}
      </div>
      <div className="hero-shade" />
      <span className="hero-star s1" aria-hidden="true" />
      <span className="hero-star s2" aria-hidden="true" />
      <span className="hero-star s3" aria-hidden="true" />

      <div className="hero-inner">
        {hero.badge && <p className="hero-badge" style={{ '--d': 0 }}><BotIcon /> {hero.badge} <i /></p>}
        <h1 style={{ '--d': 1 }}><Heading text={hero.heading} /></h1>
        {hero.text && <p className="hero-text" style={{ '--d': 2 }}>{hero.text}</p>}
        {hero.motto_enabled && hero.motto_text && (
          <p className="hero-motto" style={{ '--d': 3 }}><SparkIcon /> {hero.motto_label} <b>{hero.motto_text}</b> <i /></p>
        )}
        <div className="hero-btns" style={{ '--d': 4 }}>
          <SiteLink url={hero.btn1_url} className="hero-btn main">{hero.btn1_text} <ArrowRightIcon /></SiteLink>
          {hero.btn2_enabled && hero.btn2_text && (
            <SiteLink url={hero.btn2_url} className="hero-btn glass"><CapIcon /> {hero.btn2_text}</SiteLink>
          )}
        </div>
        {hero.chips?.length > 0 && (
          <ul className="hero-chips">
            {hero.chips.map((c, i) => {
              const Icon = COURSE_ICONS[c.icon]?.Icon
              return (
                <li key={i} style={{ '--d': i + 5, '--nc': neonOf(c.icon) }}>
                  <i>{Icon && <Icon />}</i> {c.text}
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <svg className="hero-wave" viewBox="0 0 2880 120" preserveAspectRatio="none" aria-hidden="true">
        <path className="w1" d="M0 70C180 20 540 120 720 70S1260 20 1440 70 1800 120 2160 70 2700 20 2880 70V120H0Z" />
        <path className="w2" d="M0 80C180 30 540 125 720 80S1260 30 1440 80 1800 125 2160 80 2700 30 2880 80V120H0Z" />
      </svg>
    </section>
  )
}
