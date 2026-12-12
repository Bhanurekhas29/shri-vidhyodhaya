import Reveal from '../home/Reveal.jsx'
import SiteLink from '../site/SiteLink.jsx'
import { COURSE_ICONS } from './courseIcons.jsx'
import './classHero.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const CapIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V16c0 1.500 3 3 6 3s6-1.500 6-3v-4.500M22 9v6" /></svg>
const ArrowDown = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
const CheckIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.500" /><path d="M7.500 12.500l3 3 6-6.500" /></svg>

const TONES = ['blue', 'orange', 'purple']

// Courses "class hero": welcome text, buttons, feature cards and a photo for the chosen class
export default function ClassHero({ data }) {
  return (
    <Reveal as="section" className="chr" aria-label="Class welcome">
      <span className="chr-deco a" aria-hidden="true" />
      <span className="chr-deco b" aria-hidden="true" />

      <div className="chr-in">
        <div className="chr-copy">
          {data.pill && <p className="chr-pill"><i /> {data.pill}</p>}
          <h1><Heading text={data.heading} /></h1>
          {data.tagline && <p className="chr-tag">{data.tagline}</p>}
          {data.text && <p className="chr-text">{data.text}</p>}

          <div className="chr-btns">
            {data.btn1_text && data.btn1_url && <SiteLink url={data.btn1_url} className="chr-b1">{data.btn1_text} <ArrowDown /></SiteLink>}
            {data.btn2_text && data.btn2_url && <SiteLink url={data.btn2_url} className="chr-b2"><CapIcon /> {data.btn2_text}</SiteLink>}
          </div>

          {data.features.length > 0 && (
            <ul className="chr-feats">
              {data.features.map((f, i) => {
                const Icon = COURSE_ICONS[f.icon]?.Icon
                return (
                  <li key={i} className={TONES[i % 3]} style={{ '--d': `${300 + i * 120}ms` }}>
                    <span>{Icon && <Icon />}</span>
                    {f.text}
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="chr-pic">
          {data.photo && <div className="chr-frame"><img src={data.photo.url} alt={data.photo_alt || ''} loading="eager" decoding="async" /></div>}
          {data.age_badge && <span className="chr-age"><CheckIcon /> {data.age_badge}</span>}
          {data.open_badge && <span className="chr-open"><i /> {data.open_badge}</span>}
        </div>
      </div>
    </Reveal>
  )
}
