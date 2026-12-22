import { useEffect, useState } from 'react'
import Reveal from './Reveal.jsx'
import './testimonials.css'

// *words* are purple, ~words~ are orange
function Heading({ text }) {
  return text.split(/(\*[^*]+\*|~[^~]+~)/).filter(Boolean).map((part, i) => {
    if (part.startsWith('*')) return <em key={i} className="p">{part.slice(1, -1)}</em>
    if (part.startsWith('~')) return <em key={i} className="o">{part.slice(1, -1)}</em>
    return part
  })
}

const Star = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z" /></svg>
const Arrow = ({ back }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={back ? 'M19 12H5M11 6l-6 6 6 6' : 'M5 12h14M13 6l6 6-6 6'} /></svg>

// Home "Parent Testimonials": photo and a slider of parent words
export default function Testimonials({ data }) {
  const [i, setI] = useState(0)
  const [hold, setHold] = useState(false)
  const n = data.items.length
  const cur = data.items[i % n]

  // Slide on its own every 8 seconds (stops while the visitor hovers or touches)
  useEffect(() => {
    if (n < 2 || hold || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((x) => (x + 1) % n), 8000)
    return () => clearInterval(t)
  }, [n, hold])

  return (
    <Reveal as="section" className="tst" aria-label="Parent testimonials">
      <span className="tst-cloud" aria-hidden="true" />
      <span className="tst-heart" aria-hidden="true" />

      <header className="tst-head">
        {data.label && <p className="tst-label">{data.label}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.text && <p className="tst-text">{data.text}</p>}
      </header>

      <div className="tst-wrap" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onTouchStart={() => setHold(true)}>
        <div className="tst-photo">
          {cur.photo && <img key={i} src={cur.photo.url} alt={cur.alt || cur.name} />}
        </div>

        <div className="tst-card">
          <div className="tst-top">
            {data.card_label && <span className="tst-kicker">{data.card_label}</span>}
            <span className="tst-stars" role="img" aria-label={`${cur.stars} out of 5 stars`}>{[1, 2, 3, 4, 5].map((s) => <span key={s} className={s <= cur.stars ? 'on' : ''}><Star /></span>)}</span>
          </div>
          {data.card_title && <h3>{data.card_title}</h3>}
          <span className="tst-q" aria-hidden="true">&ldquo;</span>
          <div key={i} className="tst-body" aria-live="polite">
            <blockquote>&ldquo;{cur.quote}&rdquo;</blockquote>
            <p className="tst-name">{cur.name}</p>
            {cur.role && <p className="tst-role">{cur.role}</p>}
          </div>
          {n > 1 && (
            <div className="tst-nav">
              <div className="tst-dots">
                {data.items.map((_, d) => <button type="button" key={d} className={d === i % n ? 'on' : ''} onClick={() => setI(d)} aria-label={`Show testimonial ${d + 1}`} />)}
              </div>
              <div className="tst-btns">
                <button type="button" onClick={() => setI((x) => (x - 1 + n) % n)} aria-label="Previous"><Arrow back /></button>
                <button type="button" onClick={() => setI((x) => (x + 1) % n)} aria-label="Next"><Arrow /></button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  )
}
