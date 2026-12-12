import SiteLink from '../site/SiteLink.jsx'
import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import './aboutHero.css'

// Heading text: *words* between stars get the pink colour
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const SparkIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 4l1.800 4.700L16.500 10.500 11.800 12.300 10 17l-1.800-4.700L3.500 10.500l4.700-1.800z" /><path d="M18 3v4M16 5h4" /></svg>
const BotIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 4v4M9 13v1.500M15 13v1.500M9 17h6" /><circle cx="12" cy="3.500" r="1" /></svg>
const CapIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V16c0 1.500 2.700 3 6 3s6-1.500 6-3v-4.500" /></svg>

// About page hero: text on the left, child picture with floating shapes on the right
export default function AboutHero({ data }) {
  const arrow = (url) => (url.startsWith('#') ? 'down' : 'right')

  return (
    <section className="abh" aria-label="Welcome">
      <span className="abh-sun" aria-hidden="true">
        <svg viewBox="0 0 60 60"><g stroke="#f0a030" strokeWidth="3" strokeLinecap="round"><path d="M30 3v7M30 50v7M3 30h7M50 30h7M11 11l5 5M44 44l5 5M49 11l-5 5M16 44l-5 5" /></g><circle cx="30" cy="30" r="13" fill="#f4b840" /><circle cx="25" cy="27" r="1.600" fill="#7a4a10" /><circle cx="35" cy="27" r="1.600" fill="#7a4a10" /><path d="M25 34q5 4 10 0" stroke="#7a4a10" strokeWidth="1.800" fill="none" strokeLinecap="round" /></svg>
      </span>
      <span className="abh-plane" aria-hidden="true">
        <svg viewBox="0 0 48 48"><path d="M4 22L44 4 30 44 22 28z" fill="#5b8def" /><path d="M44 4L22 28l-2 12 4-9z" fill="#3f6fd0" /></svg>
      </span>
      <span className="abh-dot d1" aria-hidden="true" />
      <span className="abh-dot d2" aria-hidden="true" />

      <div className="abh-in">
        <div className="abh-copy">
          {data.welcome && <p className="abh-welcome" style={{ '--d': 0 }}><SparkIcon /> {data.welcome}</p>}
          {(data.pill1 || data.pill2) && (
            <div className="abh-tags" style={{ '--d': 1 }}>
              {data.pill1 && <span className="blue"><BotIcon /> {data.pill1}</span>}
              {data.pill2 && <span className="orange"><CapIcon /> {data.pill2}</span>}
            </div>
          )}
          <h1 style={{ '--d': 2 }}><Heading text={data.heading} /></h1>
          {data.text && <p className="abh-text" style={{ '--d': 3 }}>{data.text}</p>}
          {(data.btn1_text || data.btn2_text) && (
            <div className="abh-btns" style={{ '--d': 4 }}>
              {data.btn1_text && <SiteLink url={data.btn1_url} className="abh-btn main">{data.btn1_text} <ArrowRightIcon /></SiteLink>}
              {data.btn2_text && (
                <SiteLink url={data.btn2_url} className="abh-btn line">
                  {data.btn2_text}
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={arrow(data.btn2_url) === 'down' ? { transform: 'rotate(90deg)' } : undefined}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </SiteLink>
              )}
            </div>
          )}
          {data.chips.length > 0 && (
            <ul className="abh-chips" style={{ '--d': 5 }}>
              {data.chips.map((c, i) => <li key={c + i} className={`c${i % 4}`}><i /> {c}</li>)}
            </ul>
          )}
        </div>

        <div className="abh-art">
          <span className="abh-glow" aria-hidden="true" />
          {data.photo && <img className="abh-kid" src={data.photo.url} alt={data.photo_alt || ''} fetchPriority="high" decoding="async" />}
          {data.rocket && <img className="abh-rocket" src={data.rocket.url} alt="" decoding="async" />}
        </div>
      </div>

      <svg className="abh-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path d="M0 50c180-40 360-44 600-20s480 40 840-8v58H0z" fill="#fff" /></svg>
    </section>
  )
}
