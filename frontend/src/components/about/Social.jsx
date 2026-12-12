import { Link } from 'react-router-dom'
import Reveal from '../home/Reveal.jsx'
import './social.css'

const InstaIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.500" cy="6.500" r="1" fill="currentColor" /></svg>
const VideoIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2.500" /><path d="M16 10l6-3v10l-6-3" /></svg>
const PlayBox = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M10 9.500v5l4-2.500z" fill="currentColor" /></svg>
const Arrow = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>

// Internal links use the router, https links open in a new tab
function Btn({ text, url, cls, icon, arrow }) {
  if (!text) return null
  const inner = <>{icon}{text}{arrow && <Arrow />}</>
  if (url.startsWith('https://')) return <a className={cls} href={url} target="_blank" rel="noopener noreferrer">{inner}</a>
  return <Link className={cls} to={url}>{inner}</Link>
}

// About "Campus Stories & Social": centred heading and one card with an Instagram reel and its details
export default function Social({ data }) {
  const Reel = data.reel_url ? 'a' : 'div'
  const reelProps = data.reel_url ? { href: data.reel_url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'Watch the reel on Instagram' } : {}

  return (
    <Reveal as="section" className="soc" aria-label="Campus stories and social">
      <header className="soc-head">
        {data.label && <p className="soc-pill"><VideoIcon /> {data.label}</p>}
        <h2>{data.heading.replace(/\*/g, '')}</h2>
        {data.text && <p className="soc-p">{data.text}</p>}
      </header>

      <div className="soc-card">
        <div className="soc-stage">
          <Reel className="soc-reel" {...reelProps}>
            {data.photo && <img src={data.photo.url} alt={data.photo_alt || ''} loading="lazy" decoding="async" />}
            <span className="soc-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg></span>
            <div className="soc-cap">
              {data.handle && <b><i>SV</i> {data.handle}</b>}
              {data.caption && <span>{data.caption}</span>}
            </div>
          </Reel>
        </div>

        <div className="soc-info">
          <div className="soc-who">
            <span className="soc-ig"><InstaIcon /></span>
            <div>
              {data.handle && <b>{data.handle}</b>}
              {data.handle_note && <small>{data.handle_note}</small>}
            </div>
          </div>
          {data.body && <p className="soc-body">{data.body}</p>}
          {data.hashtags.length > 0 && (
            <ul className="soc-tags">
              {data.hashtags.map((t, i) => <li key={t} className={`t${i % 6}`} style={{ '--d': `${i * 90}ms` }}>#{t}</li>)}
            </ul>
          )}
          <div className="soc-btns">
            <Btn text={data.btn1_text} url={data.btn1_url} cls="soc-btn solid" icon={<PlayBox />} />
            <Btn text={data.btn2_text} url={data.btn2_url} cls="soc-btn line" arrow />
          </div>
        </div>
      </div>
    </Reveal>
  )
}
