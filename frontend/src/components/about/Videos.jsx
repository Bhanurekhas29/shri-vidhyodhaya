import { useState } from 'react'
import Reveal from '../home/Reveal.jsx'
import VideoPopup from '../site/VideoPopup.jsx'
import { videoThumb as thumb, hasVideo } from '../home/videoUrl.js'
import { STEMP_COLORS } from './stemColors.js'
import './videos.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const PlaySvg = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.500v13l11-6.500z" /></svg>
const SparkSvg = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M10 4l1.600 4.400L16 10l-4.400 1.600L10 16l-1.600-4.400L4 10l4.400-1.600zM18 14l.9 2.100L21 17l-2.100.9L18 20l-.9-2.100L15 17l2.100-.9z" /></svg>
const CamSvg = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2.500" /><path d="M16 10l6-3v10l-6-3" /></svg>
const ClockSvg = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>


// About "See the Magic of Learning": a big featured video and smaller video cards
export default function Videos({ data }) {
  const [modal, setModal] = useState(null) // the video shown in the pop-up
  const main = data.main

  const close = () => setModal(null)

  return (
    <Reveal as="section" className="vdo" aria-label="Campus videos">
      <header className="vdo-head">
        {data.label && <p className="vdo-pill"><SparkSvg /> {data.label}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.text && <p className="vdo-text">{data.text}</p>}
      </header>

      <div className="vdo-main">
        {thumb(main) && <img src={thumb(main)} alt={main.alt || main.title} />}
        <span className="vdo-shade" aria-hidden="true" />
        {main.badge && <span className="vdo-badge"><i /> {main.badge}</span>}
        {hasVideo(main) && <button type="button" className="vdo-play" onClick={() => setModal({ v: main, t: main.title })} aria-label={`Play ${main.title}`}><PlaySvg /></button>}
        <div className="vdo-info">
          <div>
            {main.eyebrow && <p className="vdo-eye"><CamSvg /> {main.eyebrow}</p>}
            <h3>{main.title}</h3>
            {main.text && <p>{main.text}</p>}
          </div>
          {main.duration && <span className="vdo-time"><ClockSvg /> {main.duration}</span>}
        </div>
      </div>

      {data.videos.length > 0 && (
        <div className="vdo-grid">
          {data.videos.map((v, i) => {
            const inner = (
              <>
                <span className="vdo-th">
                  {thumb(v) && <img src={thumb(v)} alt={v.alt || ''} loading="lazy" decoding="async" />}
                  {v.tag && <span className="vdo-tag">{v.tag}</span>}
                  {hasVideo(v) && <span className="vdo-mini"><PlaySvg /></span>}
                </span>
                {v.tag && <small>{v.tag}</small>}
                <b>{v.title}</b>
                {v.text && <span className="vdo-desc">{v.text}</span>}
              </>
            )
            const props = { className: 'vdo-card', style: { '--tc': STEMP_COLORS[v.color]?.swatch, '--d': `${(i % 3) * 120}ms` } }
            if (hasVideo(v)) return <button type="button" key={i} {...props} onClick={() => setModal({ v, t: v.title })} aria-label={`Play ${v.title}`}>{inner}</button>
            return <div key={i} {...props}>{inner}</div>
          })}
        </div>
      )}

      {modal && <VideoPopup video={modal.v} title={modal.t} onClose={close} />}
    </Reveal>
  )
}
