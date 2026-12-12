import { useEffect } from 'react'
import { videoEmbed } from '../home/videoUrl.js'
import './videoPopup.css'

// Pop-up player for an uploaded video file or a social media link (YouTube, Instagram, Facebook, Twitter/X, Vimeo)
export default function VideoPopup({ video, title = 'Video', onClose }) {
  const file = video?.video?.url
  const link = video?.url || ''
  const emb = file ? null : videoEmbed(link)

  // Close with Esc and stop the page from scrolling behind the pop-up
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <div className="vpp" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className={`vpp-in ${emb?.tall ? 'tall' : ''}`} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="vpp-x" onClick={onClose} aria-label="Close video">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        {file && <video src={file} controls autoPlay playsInline poster={video.photo?.url || undefined} />}
        {emb && <iframe src={emb.embed} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />}
        {!file && !emb && <p className="vpp-none">This video cannot be shown here.</p>}
        {link && !file && <a className="vpp-open" href={link} target="_blank" rel="noopener noreferrer">Not playing? Open on {emb?.kind || 'the website'}</a>}
      </div>
    </div>
  )
}
