import { useEffect, useRef, useState } from 'react'
import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import SiteLink from '../site/SiteLink.jsx'
import { STEM_ICONS } from './stemTheme.jsx'
import './stem.css'

// *words* between stars are orange
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const CHIP_CLASS = ['sci', 'tech', 'eng', 'math']
const img = (n) => `/images/stem/${n}.webp`

// Home "STEM Powered School": S-T-E-M picture and programme cards
export default function Stem({ data }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  // Pop things in when the section comes into view
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const RobotIcon = STEM_ICONS.robot.Icon

  return (
    <section ref={ref} className={`stm ${shown ? 'in' : ''}`} aria-label="STEM powered school">
      <span className="stm-dot d1" aria-hidden="true" />
      <span className="stm-dot d2" aria-hidden="true" />
      <span className="stm-dot d3" aria-hidden="true" />
      <span className="stm-bot" aria-hidden="true"><RobotIcon /></span>

      <header className="stm-head">
        {data.label && <p className="stm-label"><RobotIcon /> {data.label}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.tagline && <p className="stm-tag">{data.tagline}</p>}
        {data.text && <p className="stm-text">{data.text}</p>}
      </header>

      {data.show_art && (
        <div className="stm-panel">
          <div className="stm-art" role="img" aria-label={data.art_alt || undefined}>
            <img className="stm-p abacus" src={img('abacus')} alt="" loading="lazy" />
            <img className="stm-p divide" src={img('divide')} alt="" loading="lazy" />
            <img className="stm-p tools" src={img('tools')} alt="" loading="lazy" />
            <img className="stm-p geo" src={img('geometry')} alt="" loading="lazy" />
            <img className="stm-p l s" src={img('s')} alt="" loading="lazy" />
            <img className="stm-p l t" src={img('t')} alt="" loading="lazy" />
            <img className="stm-p l e" src={img('e')} alt="" loading="lazy" />
            <img className="stm-p l m" src={img('m')} alt="" loading="lazy" />
          </div>
          <ul className="stm-chips">
            {data.chips.map((c, i) => (
              <li key={i} className={CHIP_CLASS[i % 4]} style={{ '--d': `${i * 90}ms` }}>
                <b>{c.title}</b>
                <span>{c.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="stm-progs">
        {data.programmes.map((p, i) => {
          const TagIcon = STEM_ICONS[p.tag_icon]?.Icon || STEM_ICONS.gear.Icon
          const FeatIcon = STEM_ICONS[p.feature_icon]?.Icon || STEM_ICONS.gear.Icon
          return (
            <article key={i} className={`stm-card ${p.theme}`} style={{ '--d': `${i * 140}ms` }}>
              <div className="stm-ph">
                {p.photo && <img src={p.photo.url} alt={p.alt || p.title} loading="lazy" />}
                {p.tag && <span className="stm-pill"><TagIcon /> {p.tag}</span>}
              </div>
              <div className="stm-body">
                {p.grade && <span className="stm-grade">{p.grade}</span>}
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <div className="stm-foot">
                  <span className="stm-feat"><FeatIcon /> {p.feature}</span>
                  {p.url && p.link_text && <SiteLink url={p.url} className="stm-go" label={p.aria}>{p.link_text} <ArrowRightIcon /></SiteLink>}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
