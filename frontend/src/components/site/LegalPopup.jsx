import { useEffect, useRef } from 'react'
import './legalPopup.css'

// Footer link addresses and the legal document each one opens
export const LEGAL_LINKS = { '#privacy': 'privacy', '#terms': 'terms' }

// Pop-up with a close button; Esc and a click outside also close it. The text comes from Legal Pages in the admin.
export default function LegalPopup({ id, legal, onClose }) {
  const doc = legal?.[LEGAL_LINKS[id]]
  const closeRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose])

  if (!doc) return null
  return (
    <div className="lgp" role="dialog" aria-modal="true" aria-labelledby="lgp-t" onClick={onClose}>
      <div className="lgp-in" onClick={(e) => e.stopPropagation()}>
        <button type="button" ref={closeRef} className="lgp-x" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.600" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
        <h2 id="lgp-t">{doc.title}</h2>
        <div className="lgp-body">
          {doc.sections.map((s, i) => <section key={i}><h3>{s.heading}</h3><p>{s.text}</p></section>)}
        </div>
        <button type="button" className="lgp-ok" onClick={onClose}>Close</button>
      </div>
    </div>
  )
}
