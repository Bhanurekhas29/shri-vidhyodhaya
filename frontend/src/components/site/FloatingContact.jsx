import { useEffect, useRef, useState } from 'react'
import './floating-contact.css'

const Wa = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.1c-.2.7-1.4 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.300 2.400 1.500.3.1.5.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.4Z"/></svg>
const Ph = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .7-.2 1l-2.300 2.200Z"/></svg>
const Ml = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5h18a1 1 0 0 1 1 1v.5l-10 6.500L2 6.500V6a1 1 0 0 1 1-1Zm19 3.900V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.900l10 6.500 10-6.500Z"/></svg>

// Mail services that accept a ready-made message (anyone else can copy the address)
const mailLinks = (to, su, body) => {
  const e = encodeURIComponent
  return [
    { label: 'Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${e(to)}&su=${e(su)}&body=${e(body)}`, ext: true },
    { label: 'Outlook', href: `https://outlook.live.com/mail/0/deeplink/compose?to=${e(to)}&subject=${e(su)}&body=${e(body)}`, ext: true },
  ]
}

// The email button opens a small menu (Gmail, Outlook, copy address) on phones and computers
function MailButton({ item, email, subject, body, delay }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const box = useRef(null)
  const { Icon, label, href } = item

  // Close the menu on outside click or Escape
  useEffect(() => {
    if (!open) return undefined
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', away)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', away); document.removeEventListener('keydown', esc) }
  }, [open])

  const toggle = (e) => {
    e.preventDefault()
    setOpen(!open)
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(email) } catch { /* ignore */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="fc-mail" ref={box}>
      <a className="fc-btn ml" href={href} style={{ '--d': delay }} aria-label={label} aria-haspopup="menu" aria-expanded={open} onClick={toggle}>
        <Icon />
        <span className="fc-tip">{label}</span>
      </a>
      {open && (
        <div className="fc-menu" role="menu" aria-label="Choose how to email us">
          <p>Email us with</p>
          {mailLinks(email, subject, body).map((m) => (
            <a key={m.label} role="menuitem" href={m.href} onClick={() => setOpen(false)} {...(m.ext ? { target: '_blank', rel: 'noreferrer' } : {})}>{m.label}</a>
          ))}
          <button type="button" role="menuitem" onClick={copy}>{copied ? 'Copied!' : `Copy ${email}`}</button>
        </div>
      )}
    </div>
  )
}

// On phones the whole button stack can be dragged to either side of the screen (it snaps to the nearest edge)
function useDrag() {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0, left: false })
  const st = useRef(null)

  const down = (e) => {
    if (!window.matchMedia('(max-width: 640px)').matches || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    st.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y, r, moved: false }
  }
  const move = (e) => {
    const d = st.current
    if (!d) return
    const dx = e.clientX - d.sx
    const dy = e.clientY - d.sy
    if (!d.moved && Math.hypot(dx, dy) < 8) return
    d.moved = true
    d.dx = dx
    // Keep the stack inside the screen
    const x = Math.min(Math.max(d.ox + dx, d.ox - d.r.left), d.ox + (innerWidth - d.r.right))
    const y = Math.min(Math.max(d.oy + dy, d.oy - d.r.top), d.oy + (innerHeight - d.r.bottom))
    setPos((p) => ({ ...p, x, y, drag: true }))
  }
  const up = () => {
    const d = st.current
    st.current = null
    if (!d || !d.moved) return
    // Snap to the nearest side; the click that follows a drag is ignored
    const centre = d.r.left + d.r.width / 2 + (d.dx || 0)
    const left = centre < innerWidth / 2
    setPos((p) => ({ ...p, x: left ? d.ox - d.r.left + 10 : d.ox + (innerWidth - d.r.right) - 10, left, drag: false }))
    ref.current.dataset.moved = '1'
    setTimeout(() => { if (ref.current) delete ref.current.dataset.moved }, 50)
  }
  const stopClick = (e) => { if (ref.current?.dataset.moved) { e.preventDefault(); e.stopPropagation() } }
  return { ref, pos, handlers: { onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up, onClickCapture: stopClick } }
}

// Floating WhatsApp, call and email buttons (phone and email come from the header settings, texts from Floating Buttons)
export default function FloatingContact({ phone, email, settings }) {
  const st = settings || {}
  const { ref, pos, handlers } = useDrag()
  if (st.enabled === false) return null
  const digits = (phone || '').replace(/\D/g, '')
  const wa = digits.length === 10 ? `91${digits}` : digits

  const items = [
    st.wa_enabled !== false && wa && { cls: 'wa', label: 'WhatsApp us', href: `https://wa.me/${wa}${st.wa_message ? `?text=${encodeURIComponent(st.wa_message)}` : ''}`, Icon: Wa, ext: true },
    st.call_enabled !== false && digits && { cls: 'ph', label: 'Call us', href: `tel:+${wa}`, Icon: Ph },
    st.mail_enabled !== false && email && { cls: 'ml', label: 'Email us', href: `mailto:${email}?subject=${encodeURIComponent(st.mail_subject || '')}&body=${encodeURIComponent(st.mail_body || '')}`, Icon: Ml, mail: true },
  ].filter(Boolean)
  if (!items.length) return null

  return (
    <nav ref={ref} className={`fc${pos.left ? ' left' : ''}`} style={{ translate: `${pos.x}px ${pos.y}px`, transition: pos.drag ? 'none' : undefined }} aria-label="Contact the school" {...handlers}>
      {items.map((it, i) => it.mail ? (
        <MailButton key={it.cls} item={it} email={email} subject={st.mail_subject || ''} body={st.mail_body || ''} delay={`${i * 0.35}s`} />
      ) : (
        <a key={it.cls} className={`fc-btn ${it.cls}`} href={it.href} style={{ '--d': `${i * 0.35}s` }} aria-label={it.label} {...(it.ext ? { target: '_blank', rel: 'noreferrer' } : {})}>
          <it.Icon />
          <span className="fc-tip">{it.label}</span>
        </a>
      ))}
    </nav>
  )
}
