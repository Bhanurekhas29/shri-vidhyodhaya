import { useEffect, useRef, useState } from 'react'
import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import SiteLink from '../site/SiteLink.jsx'
import { ACAD_COLORS } from './academicsColors.js'
import './academics.css'

// *words* between stars are orange
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const BusIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 16V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8" /><path d="M2 16h20v2H2zM4 11h16" /><circle cx="7.500" cy="19.500" r="1.500" /><circle cx="16.500" cy="19.500" r="1.500" /></svg>
const SmileIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8.500 14c1 1.500 2 2 3.500 2s2.500-.5 3.500-2" /><path d="M9 9.500v.5M15 9.500v.5" /></svg>
const SunIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900l2.100 2.100M17 17l2.100 2.100M4.900 19.100L7 17M17 7l2.100-2.100" /></svg>
const StarOutline = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" /></svg>

// A train wheel: dark disc with a ring colour and a turning gear
function Wheel({ ring, big = false }) {
  return (
    <span className={`acd-wheel ${big ? 'big' : ''}`} style={{ '--ring': ring }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.600" strokeLinecap="round"><circle cx="12" cy="12" r="3" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.100 2.100M16.300 16.300l2.100 2.100M5.600 18.400l2.100-2.100M16.300 7.700l2.100-2.100" /></g></svg>
    </span>
  )
}

const SoundIcon = ({ on }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" />{on ? <path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12" /> : <path d="M17 9l5 6M22 9l-5 6" />}</svg>

const LOOP = 21000 // same length as the train animation in academics.css

// Soft train sound made in the browser: puffs while the train moves and a whistle when it arrives
function useTrainSound(on, startRef, visibleRef) {
  useEffect(() => {
    if (!on) return
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    ctx.resume() // browsers may start audio paused until it is resumed
    const noise = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1

    const puff = () => {
      const src = ctx.createBufferSource()
      const f = ctx.createBiquadFilter()
      const g = ctx.createGain()
      src.buffer = noise
      f.type = 'lowpass'
      f.frequency.value = 700
      g.gain.setValueAtTime(0.0001, ctx.currentTime)
      g.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 0.03)
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.22)
      src.connect(f).connect(g).connect(ctx.destination)
      src.start()
    }
    const whistle = () => {
      ;[[620, 0], [780, 0.28]].forEach(([hz, at]) => {
        const o = ctx.createOscillator()
        const g = ctx.createGain()
        o.type = 'triangle'
        o.frequency.value = hz
        g.gain.setValueAtTime(0.0001, ctx.currentTime + at)
        g.gain.exponentialRampToValueAtTime(0.07, ctx.currentTime + at + 0.05)
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + 0.6)
        o.connect(g).connect(ctx.destination)
        o.start(ctx.currentTime + at)
        o.stop(ctx.currentTime + at + 0.7)
      })
    }

    let last = 0
    let lastLoop = -1
    const timer = setInterval(() => {
      if (!startRef.current || !visibleRef.current) return
      const t = performance.now() - startRef.current
      const phase = (t % LOOP) / LOOP
      const loop = Math.floor(t / LOOP)
      if (loop !== lastLoop) { lastLoop = loop; whistle() }
      const moving = phase < 0.381 || (phase > 0.524 && phase < 0.905)
      if (moving && t - last > 520) { last = t; puff() }
    }, 80)
    return () => { clearInterval(timer); ctx.close() }
  }, [on, startRef, visibleRef])
}

// Home "Our Academics": a train with one car for each class
export default function Academics({ data }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  const [sound, setSound] = useState(false)
  const startRef = useRef(0)
  const visibleRef = useRef(false)
  useTrainSound(sound, startRef, visibleRef)

  // Roll the train in when the section comes into view
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (!startRef.current) startRef.current = performance.now(); setShown(true) }
      visibleRef.current = e.isIntersecting
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={ref} className={`acd ${shown ? 'in' : ''}`} aria-label="Our academics">
      <svg className="acd-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0h1440v34c-160 30-300 44-470 34S640 20 420 36 120 70 0 48z" fill="#fff" />
      </svg>

      <span className="acd-cloud" aria-hidden="true"><i /><i /></span>
      <span className="acd-sun" aria-hidden="true" />
      <span className="acd-star s1" aria-hidden="true" />
      <span className="acd-star s2" aria-hidden="true" />
      <span className="acd-star s3" aria-hidden="true" />
      <svg className="acd-squiggle" viewBox="0 0 80 24" aria-hidden="true"><path d="M2 12c8-12 14-12 22 0s14 12 22 0 14-12 22 0" fill="none" stroke="#d9c8f5" strokeWidth="2.500" strokeLinecap="round" /></svg>

      <header className="acd-head">
        {data.label && <p className="acd-label"><BusIcon /> {data.label}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.subtitle && <p className="acd-sub">{data.subtitle}</p>}
      </header>

      <div className="acd-scene">
        <div className="acd-train" style={{ '--n': data.cars.length }}>
          <div className="acd-engine">
            <span className="acd-smoke" aria-hidden="true"><i /><i /><i /></span>
            <span className="acd-chimney" aria-hidden="true" />
            {data.flag && <span className="acd-flag" aria-hidden="true"><b>{data.flag}</b></span>}
            <div className="acd-body">
              <div className="acd-plate"><SmileIcon /> <span>{data.engine}</span> <StarOutline /></div>
              <div className="acd-route">
                <span className="acd-badge"><SunIcon /></span>
                <p><small>Route</small><b>{data.route_name}</b></p>
              </div>
            </div>
            <div className="acd-wheels"><Wheel ring="#f6c90e" /><Wheel ring="#f6c90e" big /><Wheel ring="#f6c90e" /></div>
          </div>

          {data.cars.map((c, i) => {
            const col = ACAD_COLORS[c.color] || ACAD_COLORS.pink
            return (
              <article key={i} className={`acd-car ${i % 2 ? 'low' : ''}`} style={{ '--c': col.bg, '--i': i }}>
                <div className="acd-top">
                  <span className="acd-chip">{c.chip}</span>
                  <span className="acd-no">Car<br />{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div className="acd-pic">{c.photo && <img src={c.photo.url} alt={c.alt || ""} loading="lazy" decoding="async" />}</div>
                <h3>{c.title}</h3>
                {c.text && <p>{c.text}</p>}
                {data.btn_text && c.url && <SiteLink url={c.url} className="acd-btn" label={c.aria}>{data.btn_text} <ArrowRightIcon /></SiteLink>}
                <div className="acd-wheels"><Wheel ring="rgba(255,255,255,0.7)" /><Wheel ring="rgba(255,255,255,0.7)" /></div>
              </article>
            )
          })}
        </div>
        <div className="acd-track" aria-hidden="true" />
      </div>
      <button type="button" className="acd-sound" aria-pressed={sound} onClick={() => setSound(!sound)}>
        <SoundIcon on={sound} /> {sound ? 'Train sound on' : 'Train sound off'}
      </button>
    </section>
  )
}
