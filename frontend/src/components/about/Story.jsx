import Reveal from '../home/Reveal.jsx'
import './story.css'

const BookIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 5h6a4 4 0 014 4v10a3 3 0 00-3-3H2zM22 5h-6a4 4 0 00-4 4v10a3 3 0 013-3h7z" /></svg>
const SmileIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M8 14s1.500 2 4 2 4-2 4-2M9 9.500h.01M15 9.500h.01" /></svg>

// About "Our Story": photo with a floating badge on the left, text on the right
export default function Story({ data }) {
  return (
    <Reveal as="section" className="sty" id="our-story" aria-label="Our story">
      <div className="sty-in">
        <div className="sty-photo">
          <span className="sty-blob" aria-hidden="true" />
          {data.photo && <img src={data.photo.url} alt={data.photo_alt || ''} loading="lazy" decoding="async" />}
          {(data.badge_label || data.badge_text) && (
            <div className="sty-badge">
              <span><SmileIcon /></span>
              <p>{data.badge_label && <b>{data.badge_label}</b>}{data.badge_text}</p>
            </div>
          )}
        </div>

        <div className="sty-copy">
          {data.label && <p className="sty-pill"><BookIcon /> {data.label}</p>}
          <h2>{data.heading}</h2>
          {data.tagline && <p className="sty-tag">{data.tagline}</p>}
          {data.paragraphs.map((p, i) => <p key={i} className="sty-p">{p}</p>)}
        </div>
      </div>
    </Reveal>
  )
}
