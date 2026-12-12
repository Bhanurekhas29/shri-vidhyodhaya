import { useEffect, useRef } from 'react'
import SiteLink from './SiteLink.jsx'
import './thankYouPopup.css'

const Check = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg>
const Star = ({ c }) => <svg className={`typ-star ${c}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.900 6.200 6.800.8-5 4.700 1.300 6.700L12 17l-6 3.400 1.300-6.700-5-4.700 6.800-.8z" /></svg>
const DocIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z" /><path d="M9 8h6M9 12h6" /></svg>
const PhoneIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
const ClockIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
const Arrow = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
const X = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>

// Pop-up shown after an enquiry is sent: thank-you text, reference number and school contact details
export default function ThankYouPopup({ data, reference, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <div className="typ" role="dialog" aria-modal="true" aria-labelledby="typ-h" onClick={onClose}>
      <div className="typ-in" onClick={(e) => e.stopPropagation()}>
        <Star c="s1" /><Star c="s2" />
        <button type="button" ref={closeRef} className="typ-x" onClick={onClose} aria-label="Close"><X /></button>
        <span className="typ-ok"><span><Check /></span></span>
        {data.pill && <p className="typ-pill"><i aria-hidden="true" /> {data.pill}</p>}
        <h2 id="typ-h">{data.heading}</h2>
        <p className="typ-text">{data.text}</p>
        {(reference || data.phone || data.hours) && (
          <div className="typ-box">
            {reference && (
              <div className="typ-ref">
                <span><DocIcon /> {data.ref_label}</span>
                <b>#{reference}</b>
              </div>
            )}
            {(data.phone || data.hours) && (
              <div className="typ-info">
                {data.phone && <span><PhoneIcon /> {data.phone}</span>}
                {data.hours && <span><ClockIcon /> {data.hours}</span>}
              </div>
            )}
          </div>
        )}
        <div className="typ-btns">
          {data.btn_text && data.btn_url && <SiteLink url={data.btn_url} className="typ-go">{data.btn_text} <Arrow /></SiteLink>}
          <button type="button" className="typ-close" onClick={onClose}><X /> {data.close_text}</button>
        </div>
      </div>
    </div>
  )
}
