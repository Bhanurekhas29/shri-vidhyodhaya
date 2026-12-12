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

// About "Our Leadership": welcome text on the left, leaders on coloured bars on the right
export default function Leaders({ data }) {
  return (
    <section className="ldr" aria-label="Our leadership">
      <Reveal className="ldr-card">
        <div className="ldr-left">
          <div className="ldr-top">
            {data.pill && <span className="ldr-pill"><CapIcon /> {data.pill}</span>}
            {(data.est_label || data.est_text) && <p className="ldr-est">{data.est_label}<b>{data.est_text}</b></p>}
          </div>
          {data.eyebrow && <p className="ldr-eye">{data.eyebrow}</p>}
          <h2><Heading text={data.heading} /></h2>
          {data.text && <p className="ldr-text">{data.text}</p>}
          {data.chip && <span className="ldr-chip"><i><SparkIcon /></i> {data.chip}</span>}
        </div>

        <div className="ldr-right" style={{ '--n': data.leaders.length }}>
          {data.leaders.map((l, i) => (
            <figure className={`ldr-one${l.message ? ' has-msg' : ''}`} key={i} style={{ '--c': LEADER_COLORS[l.color]?.bg || '#d87848', '--i': i }}>
              <span className="ldr-bar" aria-hidden="true" />
              <figcaption className="ldr-plate"><b>{l.name}</b>{l.role && <small>{l.role}</small>}</figcaption>
              <div className="ldr-pic">
                {l.photo ? <img src={l.photo.url} alt={l.alt || l.name} loading="lazy" decoding="async" /> : <span aria-hidden="true">{initials(l.name)}</span>}
              </div>
              {l.message && <blockquote className="ldr-msg"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 17.500V12c0-4 2-6.500 6-7l.5 1.800C8.600 7.200 8 8.600 8 10h3v7.500zm9 0V12c0-4 2-6.500 6-7l.5 1.800C17.600 7.200 17 8.600 17 10h3v7.500z" /></svg><p>{l.message}</p></blockquote>}
            </figure>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
