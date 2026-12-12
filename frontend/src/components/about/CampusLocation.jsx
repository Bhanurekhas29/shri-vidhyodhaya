import Reveal from '../home/Reveal.jsx'
import './campusLocation.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const PinIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s7-6.200 7-12a7 7 0 10-14 0c0 5.800 7 12 7 12z" /><circle cx="12" cy="10" r="2.600" /></svg>
const ClockIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
const FlagIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 21V4M5 4h11l-2 4 2 4H5" /></svg>

const CapIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11.500V16c3 2.500 9 2.500 12 0v-4.500" /></svg>
const CheckIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 2l2.400 2 3.100-.2 1 3 2.600 1.700-.9 3 .9 3-2.600 1.700-1 3-3.100-.2L12 22l-2.400-2-3.100.2-1-3L3 15.500l.9-3-.9-3L5.500 7.800l1-3 3.100.2z" /><path d="M8.500 12l2.500 2.500 4.500-5" /></svg>
const CompassIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M15.500 8.500l-2 5-5 2 2-5z" /></svg>

// About "Campus Location": school details card and a Google map with the pin set from the admin
export default function CampusLocation({ data }) {
  const info = [
    { Icon: PinIcon, title: data.addr_title, text: data.address, c: 'pink' },
    { Icon: ClockIcon, title: data.hours_title, text: data.hours, note: data.hours_note, c: 'green' },
    { Icon: FlagIcon, title: data.land_title, text: data.landmark, c: 'orange' },
  ].filter((x) => x.text)
  const q = data.map_query || data.address
  // The exact pin comes from the Google "Embed a map" link saved in the admin; otherwise search by place name
  const src = data.map_embed || `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`

  return (
    <Reveal as="section" className="loc" aria-label="Campus location">
      <header className="loc-head">
        {data.label && <p className="loc-pill"><i /> {data.label}</p>}
        <h2><Heading text={data.heading} /></h2>
        {data.text && <p className="loc-text">{data.text}</p>}
      </header>

      <div className="loc-body">
        <div className="loc-info">
          {data.brand_name && (
            <div className="loc-brand">
              <span className="loc-bic"><CapIcon /></span>
              <div><b>{data.brand_name}</b>{data.brand_tag && <small>{data.brand_tag}</small>}</div>
            </div>
          )}
          {info.map((x, i) => (
            <div key={i} className={`loc-card ${x.c}`} style={{ '--d': `${i * 120}ms` }}>
              <span className="loc-ic"><x.Icon /></span>
              <div>
                <h3>{x.title}</h3>
                <p>{x.text}</p>
                {x.note && <small>{x.note}</small>}
              </div>
            </div>
          ))}
          {data.map_url && data.btn_text && (
            <a className="loc-btn" href={data.map_url} target="_blank" rel="noopener noreferrer">
              <CompassIcon /> {data.btn_text}
            </a>
          )}
        </div>

        <div className="loc-map">
          <iframe title={data.map_title || 'School location on Google Maps'} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          {data.map_card_title && (
            <div className="loc-mcard">
              <span><CheckIcon /></span>
              <div><b>{data.map_card_title}</b>{data.map_card_text && <small>{data.map_card_text}</small>}</div>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  )
}
