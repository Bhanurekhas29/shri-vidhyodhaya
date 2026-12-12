import { useEffect, useState } from 'react'
import Reveal from './Reveal.jsx'
import './faq.css'

// Home "Frequently Asked Questions": open and close answers, plus FAQ data for search engines
export default function Faq({ data, tone = '' }) {
  const [open, setOpen] = useState(0)

  // FAQPage structured data (added to the page head, removed when leaving)
  useEffect(() => {
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: data.items.map((q) => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a } })),
    })
    document.head.appendChild(el)
    return () => el.remove()
  }, [data])

  return (
    <Reveal as="section" className={`faq ${tone}`} aria-label="Frequently asked questions">
      <header className="faq-head">
        {data.label && <p className="faq-label">{data.label}</p>}
        <h2>{data.heading}</h2>
        {data.text && <p className="faq-text">{data.text}</p>}
      </header>
      <div className="faq-list">
        {data.items.map((q, i) => (
          <div key={i} className={`faq-item ${open === i ? 'on' : ''}`}>
            <h3>
              <button type="button" id={`faq-q${i}`} aria-expanded={open === i} aria-controls={`faq-a${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{q.q}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
              </button>
            </h3>
            <div className="faq-a" id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`}>
              <p>{q.a}</p>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}
