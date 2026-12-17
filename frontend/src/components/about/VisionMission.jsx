import Reveal from '../home/Reveal.jsx'
import './visionMission.css'

// About "Our Vision" and "Our Mission": two cards side by side, text on the left and an illustration on the right
export default function VisionMission({ data }) {
  const cards = [
    { cls: 'vision', title: data.vision_title, text: data.vision_text, photo: data.vision_photo, alt: data.vision_alt },
    { cls: 'mission', title: data.mission_title, text: data.mission_text, photo: data.mission_photo, alt: data.mission_alt },
  ].filter((c) => c.text)
  if (!cards.length) return null

  return (
    <Reveal as="section" className="vsm" aria-label="Our vision and mission">
      <div className="vsm-grid">
        {cards.map((c, i) => (
          <article key={c.cls} className={`vsm-card ${c.cls}${c.photo ? '' : ' plain'}`} style={{ '--d': `${i * 150}ms` }}>
            <div className="vsm-txt">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
            {c.photo && <img className="vsm-img" src={c.photo.url} alt={c.alt || ''} loading="lazy" decoding="async" />}
          </article>
        ))}
      </div>
    </Reveal>
  )
}
