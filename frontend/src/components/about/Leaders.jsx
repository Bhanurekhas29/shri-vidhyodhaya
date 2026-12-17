import { useState } from 'react'
import Reveal from '../home/Reveal.jsx'
import { LEADER_COLORS } from './leaderColors.js'
import './leaders.css'

// Heading text: *words* between stars get the orange colour
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const CapIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500" /></svg>
const SparkIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 3l1.900 5.100L17 10l-5.100 1.900L10 17l-1.900-5.100L3 10l5.100-1.900zM18 14l.9 2.100L21 17l-2.100.9L18 20l-.9-2.100L15 17l2.100-.9z" /></svg>

// First letters of the name, shown when no photo is chosen
const initials = (name) => name.replace(/^(mr|mrs|ms|dr)\.?\s+/i, '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('')

const QuoteIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 17.500V12c0-4 2-6.500 6-7l.5 1.800C8.600 7.200 8 8.600 8 10h3v7.500zm9 0V12c0-4 2-6.500 6-7l.5 1.800C17.600 7.200 17 8.600 17 10h3v7.500z" /></svg>
const StarIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.300l-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.9z" /></svg>

// One leader card: photo ring, name, role badge, then the message (cut short with a Read full message button)
function Card({ l, i }) {
  const [open, setOpen] = useState(false)
  const paras = (l.message || '').split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean)
  const [role, ...more] = (l.role || '').split('·').map((t) => t.trim())

  const tilt = (e) => {
    if (!window.matchMedia('(hover: hover) and (min-width: 861px)').matches) return
    const el = e.currentTarget
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `rotateY(${(x * 10).toFixed(1)}deg) rotateX(${(-y * 8).toFixed(1)}deg) translateY(-6px)`
  }
  const flat = (e) => { e.currentTarget.style.transform = '' }

  return (
    <article className="ldr-card" style={{ '--c': LEADER_COLORS[l.color]?.bg || '#d87848', '--i': i }}>
      <div className="ldr-tilt" onMouseMove={tilt} onMouseLeave={flat}>
        <div className="ldr-cover" aria-hidden="true"><i /><i /></div>
        <div className="ldr-prof">
          <div className="ldr-halo">
            <div className="ldr-pic">
              {l.photo ? <img src={l.photo.url} alt={l.alt || l.name} loading="lazy" decoding="async" /> : <span aria-hidden="true">{initials(l.name)}</span>}
            </div>
            <span className="ldr-star"><StarIcon /></span>
          </div>
          <h3>{l.name}</h3>
          {role && <span className="ldr-role">{role}</span>}
          {more.length > 0 && <p className="ldr-role2">{more.join(' · ')}</p>}
        </div>
        {paras.length > 0 && (
          <div className="ldr-msg">
            <div className="ldr-div" aria-hidden="true"><b /><QuoteIcon /><b /></div>
            <div className={`ldr-txt${open ? ' open' : ''}`}>
              {paras.map((t, k) => <p key={k}>{t}</p>)}
            </div>
            <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Show less' : 'Read full message'}</button>
          </div>
        )}
      </div>
    </article>
  )
}

// About "Our Leadership": teal section with a heading and one 3D card per leader
export default function Leaders({ data }) {
  return (
    <section className="ldr" aria-label="Our leadership">
      <span className="ldr-orb o1" aria-hidden="true" />
      <span className="ldr-orb o2" aria-hidden="true" />
      <Reveal className="ldr-wrap">
        <header className="ldr-head">
          <div className="ldr-top">
            {data.pill && <span className="ldr-pill"><CapIcon /> {data.pill}</span>}
            {(data.est_label || data.est_text) && <p className="ldr-est">{data.est_label} <b>{data.est_text}</b></p>}
          </div>
          <div className="ldr-title">
            <div>
              {data.eyebrow && <p className="ldr-eye">{data.eyebrow}</p>}
              <h2><Heading text={data.heading} /></h2>
            </div>
            <div>
              {data.text && <p className="ldr-text">{data.text}</p>}
              {data.chip && <span className="ldr-chip"><i><SparkIcon /></i> {data.chip}</span>}
            </div>
          </div>
        </header>
        <div className="ldr-list" style={{ '--n': Math.min(data.leaders.length, 2) }}>
          {data.leaders.map((l, i) => <Card key={i} l={l} i={i} />)}
        </div>
      </Reveal>
    </section>
  )
}
