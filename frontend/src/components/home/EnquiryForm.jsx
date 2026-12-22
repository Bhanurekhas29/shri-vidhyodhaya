import { useState } from 'react'
import { post } from '../../services/api.js'
import ThankYouPopup from '../site/ThankYouPopup.jsx'
import { usePhoneGuard } from '../site/phoneGuard.js'
import Reveal from './Reveal.jsx'
import './enquiryForm.css'

const DoubleCheck = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 13l4 4L14 8M10 15l2 2 9-10" /></svg>
const PhoneRing = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2zM15 3a6 6 0 0 1 6 6M15 7a2 2 0 0 1 2 2" /></svg>
const MobileIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="7" y="2.500" width="10" height="19" rx="2.500" /><path d="M10.500 18.500h3M10 5.500h4" /></svg>
const LandlineIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10c0-3 3.500-5 8-5s8 2 8 5v1.500h-4.500L14.500 10h-5L8.500 11.500H4zM6 14h12l1.500 5.500h-15zM12 15.500v2M9.500 16.500v1M14.500 16.500v1" /></svg>
const Send = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4l18 8-18 8 3-8zM6 12h8" /></svg>

const EMPTY = { name: '', child_name: '', phone: '', email: '', child_age: '', class_name: '', message: '', website: '' }

// "Admission Enquiry": text on the left, form on the right (saves into Enquiries).
// askChildName adds the child's name field (used on the Home page form)
export default function EnquiryForm({ data, askChildName = false }) {
  const [v, setV] = useState(EMPTY)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [thanks, setThanks] = useState(null)

  const set = (key) => (e) => setV({ ...v, [key]: e.target.value })
  // Only digits can be typed (also strips letters when pasting)
  const setDigits = (key, max) => (e) => setV({ ...v, [key]: e.target.value.replace(/\D/g, '').slice(0, max) })
  // Mobile: a pasted "+91 98765 43210" or "098765 43210" keeps just the 10 digits
  const guard = usePhoneGuard()
  const setMobile = (e) => {
    let d = e.target.value.replace(/\D/g, '')
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2)
    else if (d.length === 11 && d.startsWith('0')) d = d.slice(1)
    if (/[^\d+\s()-]/.test(e.target.value)) guard.flash('Only numbers are allowed')
    if (d.length > 10) guard.flash('Only 10 digits are allowed')
    setV({ ...v, phone: d.slice(0, 10) })
  }
  // The desk box can hold several numbers (split by • | / or a comma); each gets its own icon and call link.
  // A number starting with 0 (area code) is a landline, anything else is a mobile.
  const numbers = (data.desk_phone || '').split(/[•|/,;]+/).map((n) => n.trim()).filter((n) => n.replace(/\D/g, '').length >= 6).map((n) => {
    const tel = n.replace(/[^\d+]/g, '')
    return { text: n, tel, landline: /^0/.test(tel) }
  })

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (!v.name.trim()) return setError('Please enter the parent / guardian name')
    if (!/^\d{10}$/.test(v.phone)) return setError('Please enter a valid 10-digit mobile number')
    if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(v.email.trim())) return setError('Please enter a valid email address')
    if (askChildName && !v.child_name.trim()) return setError("Please enter your child's name")
    if (!v.child_age || Number(v.child_age) < 1) return setError("Please enter your child's age in years")
    if (!v.class_name) return setError('Please choose a programme')
    setSending(true)
    const res = await post('/enquiries/submit.php', { type: 'admission', ...v, phone: `+91 ${v.phone}`, email: v.email.trim(), child_name: askChildName ? v.child_name : '' })
    setSending(false)
    if (!res.success) return setError(res.message || 'Could not send. Please try again.')
    setThanks({ popup: res.popup, reference: res.reference })
    setV(EMPTY)
  }

  return (
    <Reveal as="section" className="enq" id="enquiry" aria-label="Admission enquiry">
      <div className="enq-in">
        <div className="enq-copy">
          {data.pill && <p className="enq-pill">{data.pill}</p>}
          <h2>{data.heading}</h2>
          {data.text && <p className="enq-text">{data.text}</p>}
          {data.features.length > 0 && <ul className="enq-ticks">{data.features.map((t, i) => <li key={i}><DoubleCheck /> {t}</li>)}</ul>}
          {data.desk_phone && (
            <div className="enq-desk">
              {data.desk_label && <small>{data.desk_label}</small>}
              {numbers.length > 0 ? (
                <ul>
                  {numbers.map((n, i) => (
                    <li key={i}>
                      <b>{n.text}</b>
                      <a href={`tel:${n.tel}`} aria-label={`Call ${n.landline ? 'landline' : 'mobile'} ${n.text}`}>{n.landline ? <LandlineIcon /> : <MobileIcon />}</a>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul><li><b>{data.desk_phone}</b><span className="enq-deskic"><PhoneRing /></span></li></ul>
              )}
            </div>
          )}
        </div>

        <div className="enq-card">
          {(
            <form onSubmit={submit} noValidate>
              <h3>{data.form_title}</h3>
              {data.form_text && <p className="enq-ftext">{data.form_text}</p>}

              <div className={askChildName ? 'enq-row enq-names' : undefined}>
                <div>
                  <label htmlFor="enq-name">Parent / Guardian Name</label>
                  <input id="enq-name" value={v.name} onChange={set('name')} placeholder="e.g. Ramesh Kumar" maxLength={100} autoComplete="name" />
                </div>
                {askChildName && (
                  <div>
                    <label htmlFor="enq-child">Child&apos;s Name</label>
                    <input id="enq-child" value={v.child_name} onChange={set('child_name')} placeholder="e.g. Aarav" maxLength={100} />
                  </div>
                )}
              </div>

              <div className="enq-row">
                <div>
                  <label htmlFor="enq-phone">Mobile Number</label>
                  <div className="enq-phone">
                    <span>+91</span>
                    <input id="enq-phone" type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={14} value={v.phone} onChange={setMobile} onKeyDown={guard.onKeyDown} aria-describedby="enq-phone-hint" placeholder="98765 43210" autoComplete="tel-national" />
                  </div>
                  {guard.hint && <p className="enq-hint" id="enq-phone-hint" role="alert">{guard.hint}</p>}
                </div>
                <div>
                  <label htmlFor="enq-age">Child&apos;s Age</label>
                  <input id="enq-age" inputMode="numeric" pattern="[0-9]*" value={v.child_age} onChange={setDigits('child_age', 2)} placeholder="e.g. 4" maxLength={2} />
                </div>
              </div>

              <label htmlFor="enq-email">Email Address (Optional)</label>
              <input id="enq-email" type="email" value={v.email} onChange={set('email')} placeholder="parent@example.com" maxLength={120} autoComplete="email" />

              <label htmlFor="enq-prog">Programme Interested In</label>
              <select id="enq-prog" value={v.class_name} onChange={set('class_name')}>
                <option value="">Select a programme</option>
                {data.programmes.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>

              <label htmlFor="enq-msg">Your Questions / Notes (Optional)</label>
              <textarea id="enq-msg" rows={3} value={v.message} onChange={set('message')} placeholder="Tell us about your child or questions regarding transportation, timings..." maxLength={2000} />

              {/* Hidden trap for bots */}
              <input className="enq-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" value={v.website} onChange={set('website')} />

              {error && <p className="enq-err" role="alert">{error}</p>}
              <button type="submit" className="enq-send" disabled={sending}>{sending ? 'Sending...' : data.btn_text} <Send /></button>
              {data.note && <p className="enq-note">{data.note}</p>}
            </form>
          )}
        </div>
      </div>
      {thanks?.popup && <ThankYouPopup data={thanks.popup} reference={thanks.reference} onClose={() => setThanks(null)} />}
    </Reveal>
  )
}
