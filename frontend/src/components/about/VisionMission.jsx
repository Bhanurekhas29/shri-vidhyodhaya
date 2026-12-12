import Reveal from '../home/Reveal.jsx'
import './visionMission.css'

const EyeIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>
const TargetIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.200" fill="currentColor" /></svg>

// About "Our Vision" and "Our Mission": two cards side by side
export default function VisionMission({ data }) {
  const cards = [
    { cls: 'vision', Icon: EyeIcon, title: data.vision_title, text: data.vision_text },
    { cls: 'mission', Icon: TargetIcon, title: data.mission_title, text: data.mission_text },
  ].filter((c) => c.text)
  if (!cards.length) return null

  return (
    <Reveal as="section" className="vsm" aria-label="Our vision and mission">
      <div className="vsm-grid">
        {cards.map((c, i) => (
          <article key={c.cls} className={`vsm-card ${c.cls}`} style={{ '--d': `${i * 150}ms` }}>
            <span className="vsm-ic"><c.Icon /></span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </div>
    </Reveal>
  )
}
