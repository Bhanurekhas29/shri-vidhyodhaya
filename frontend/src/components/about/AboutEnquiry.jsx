import { useState } from 'react'
import { post } from '../../services/api.js'
import ThankYouPopup from '../site/ThankYouPopup.jsx'
import { usePhoneGuard } from '../site/phoneGuard.js'
import Reveal from '../home/Reveal.jsx'
import './aboutEnquiry.css'

const DeskIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 6h10M4 11h7M4 16h5M15 18l5-5 2 2-5 5h-2z" /></svg>
const LockIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 018 0v3" /></svg>

const EMPTY = { name: '', child_name: '', phone: '', email: '', class_name: '', message: '', website: '' }

// About "Online Admission Desk": a centred enquiry form (saves into Enquiries). programmes come from the Home enquiry settings
export default function AboutEnquiry({ data, programmes = [] }) {
  const [v, setV] = useState(EMPTY)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [thanks, setThanks] = useState(null)

  const set = (key) => (e) => setV({ ...v, [key]: e.target.value })
  // Mobile: only digits; a pasted "+91 98765 43210" or "098765 43210" keeps the 10 digits
  const guard = usePhoneGuard()
  const setMobile = (e) => {
    let d = e.target.value.replace(/\D/g, '')
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2)
    else if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
    if (/[^\d+\s()-]/.test(e.target.value)) guard.flash('Only numbers are allowed')
    if (d.length > 10) guard.flash('Only 10 digits are allowed')
    setV({ ...v, phone: d.slice(0, 10) })
  }

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (!v.name.trim()) return setError('Please enter the parent / guardian name')
    if (!v.child_name.trim()) return setError("Please enter your child's name")
    if (!/^\d{10}$/.test(v.phone)) return setError('Please enter a valid 10-digit mobile number')
    if (v.email && !/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v.email.trim())) return setError('Please enter a valid email address')
    if (!v.class_name) return setError('Please choose a class')
    setSending(true)
    const res = await post('/enquiries/submit.php', { type: 'admission', ...v, phone: `+91 ${v.phone}` })
    setSending(false)
    if (!res.success) return setError(res.message || 'Could not send. Please try again.')
    setThanks({ popup: res.popup, reference: res.reference })
    setV(EMPTY)
  }

  return (
    <Reveal as="section" className="aenq" id="enquiry" aria-label="Online admission desk">
      <header className="aenq-head">
        {data.label && <p className="aenq-pill"><DeskIcon /> {data.label}</p>}
        <h2>{data.heading}</h2>
        {data.text && <p className="aenq-text">{data.text}</p>}
      </header>

      <div className="aenq-card">
        {(
          <form onSubmit={submit} noValidate>
            <div className="aenq-grid">
              <div>
                <label htmlFor="ae-name">Parent / Guardian Name <b>*</b></label>
                <input id="ae-name" value={v.name} onChange={set('name')} placeholder="e.g. Ramesh Kumar" maxLength={100} autoComplete="name" />
              </div>
              <div>
                <label htmlFor="ae-child">Child&apos;s Name <b>*</b></label>
                <input id="ae-child" value={v.child_name} onChange={set('child_name')} placeholder="e.g. Ananya Ramesh" maxLength={100} />
              </div>
              <div>
                <label htmlFor="ae-phone">Phone Number <b>*</b></label>
                <div className="aenq-phone">
                  <span>+91</span>
                  <input id="ae-phone" type="tel" inputMode="numeric" pattern="[0-9]*" value={v.phone} onChange={setMobile} onKeyDown={guard.onKeyDown} aria-describedby="ae-phone-hint" placeholder="98765 43210" autoComplete="tel-national" />
                </div>
                {guard.hint && <p className="aenq-hint" id="ae-phone-hint" role="alert">{guard.hint}</p>}
              </div>
              <div>
                <label htmlFor="ae-email">Email Address <small>(Optional)</small></label>
                <input id="ae-email" type="email" value={v.email} onChange={set('email')} placeholder="parent@example.com" maxLength={120} autoComplete="email" />
              </div>
            </div>

            <label htmlFor="ae-prog">Class Interested In <b>*</b></label>
            <select id="ae-prog" value={v.class_name} onChange={set('class_name')}>
              <option value="">Select Class Level</option>
              {programmes.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>

            <label htmlFor="ae-msg">Your Message or Questions <small>(Transport, Curriculum, Timings)</small></label>
            <textarea id="ae-msg" rows={3} value={v.message} onChange={set('message')} placeholder="Tell us about your child’s age, specific queries on transport facilities, or your preferred time to visit our Villupuram campus…" maxLength={2000} />

            {/* Hidden trap for bots */}
            <input className="aenq-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" value={v.website} onChange={set('website')} />

            {error && <p className="aenq-err" role="alert">{error}</p>}
            <button type="submit" className="aenq-send" disabled={sending}>{sending ? 'Sending...' : data.btn_text}</button>
            {data.note && <p className="aenq-note"><LockIcon /> {data.note}</p>}
          </form>
        )}
      </div>
      {thanks?.popup && <ThankYouPopup data={thanks.popup} reference={thanks.reference} onClose={() => setThanks(null)} />}
    </Reveal>
  )
}
