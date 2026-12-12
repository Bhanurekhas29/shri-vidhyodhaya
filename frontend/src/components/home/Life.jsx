import { useState } from 'react'
import Reveal from './Reveal.jsx'
import VideoPopup from '../site/VideoPopup.jsx'
import { videoThumb as thumb, hasVideo } from './videoUrl.js'
import './life.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const PlaySvg = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M8 5.500v13l11-6.500z" /></svg>

// Home "Life at Shri Vidhyodhaya": one big video and a list of small ones
export default function Life({ data }) {
  const [sel, setSel] = useState(0)
  const [playing, setPlaying] = useState(false)
  const v = data.videos[sel]

  const pick = (i) => { setSel(i); setPlaying(false) }
  const close = () => setPlaying(false)

  return (
    <Reveal as="section" className="lfe" aria-label="Life at our school">
      <span className="lfe-star" aria-hidden="true" />
      <span className="lfe-flower" aria-hidden="true"><i /><i /><i /><i /></span>

      <header className="lfe-head">
        {data.label && <p className="lfe-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2.500" /><path d="M16 10l6-3v10l-6-3" /></svg> {data.label} <i /></p>}
        <h2><Heading text={data.heading} /></h2>
        {data.text && <p className="lfe-text">{data.text}</p>}
      </header>

      {v && (
        <div className={`lfe-main ${v.theme}`}>
          <div className="lfe-screen" title={v.title}>
            {thumb(v) && <img src={thumb(v)} alt={v.alt || v.title} title={v.title} />}
            {hasVideo(v)
              ? <button type="button" className="lfe-play" onClick={() => setPlaying(true)} aria-label={`Play ${v.title}`}><PlaySvg /></button>
              : <span className="lfe-play" aria-hidden="true"><PlaySvg /></span>}
          </div>
          {(v.headline || v.detail) && (
            <div className="lfe-bar">
              <span className="lfe-bar-ic"><PlaySvg /></span>
              <div>
                {v.headline && <h3>{v.headline}</h3>}
                {v.detail && <p>{v.detail}</p>}
              </div>
              {v.tag && <span className="lfe-pill">{v.tag}</span>}
            </div>
          )}
        </div>
      )}

      {data.videos.length > 1 && (
        <div className="lfe-list">
          {data.videos.map((c, i) => (
            <button type="button" key={i} className={`lfe-card ${c.theme} ${i === sel ? 'on' : ''}`} onClick={() => pick(i)} aria-pressed={i === sel}>
              <span className="lfe-th">
                {thumb(c) && <img src={thumb(c)} alt="" loading="lazy" />}
                <span className="lfe-mini"><PlaySvg /></span>
              </span>
              {c.category && <small>{c.category}</small>}
              <b>{c.title}</b>
              <span>{c.text}</span>
            </button>
          ))}
        </div>
      )}
      {playing && <VideoPopup video={v} title={v.title} onClose={close} />}
    </Reveal>
  )
}
