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

// Home "Life at Shri Vidhyodhaya": the 1st video is always the big one, the next two are always the small cards (fixed places, nothing swaps)
export default function Life({ data }) {
  const [playing, setPlaying] = useState(-1) // index of the video in the pop-up, -1 = closed
  const v = data.videos[0]
  const small = data.videos.slice(1, 3)

  const close = () => setPlaying(-1)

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
              ? <button type="button" className="lfe-play" onClick={() => setPlaying(0)} aria-label={`Play ${v.title}`}><PlaySvg /></button>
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

      {small.length > 0 && (
        <div className="lfe-list" style={{ "--n": small.length }}>
          {small.map((c, k) => (
            <button type="button" key={k} className={`lfe-card ${c.theme}`} onClick={() => hasVideo(c) && setPlaying(k + 1)} aria-label={`Play ${c.title}`}>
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
      {playing >= 0 && <VideoPopup video={data.videos[playing]} title={data.videos[playing].title} onClose={close} />}
    </Reveal>
  )
}
