import './floating-contact.css'

const Wa = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.1c-.2.7-1.4 1.3-1.9 1.4-.5.1-1.1.1-1.8-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5.1-4.5-.1-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.300 2.400 1.500.3.1.5.1.6-.1l.8-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.7-.1 1.4Z"/></svg>
const Ph = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.100.4 2.300.6 3.600.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.500c.6 0 1 .4 1 1 0 1.300.2 2.500.6 3.600.1.300 0 .7-.2 1l-2.300 2.200Z"/></svg>
const Ml = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 5h18a1 1 0 0 1 1 1v.5l-10 6.500L2 6.500V6a1 1 0 0 1 1-1Zm19 3.900V18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.900l10 6.500 10-6.500Z"/></svg>

// Floating WhatsApp, call and email buttons (phone and email come from the header settings, texts from Floating Buttons)
export default function FloatingContact({ phone, email, settings }) {
  const st = settings || {}
  if (st.enabled === false) return null
  const digits = (phone || '').replace(/\D/g, '')
  const wa = digits.length === 10 ? `91${digits}` : digits

  const items = [
    st.wa_enabled !== false && wa && { cls: 'wa', label: 'WhatsApp us', href: `https://wa.me/${wa}${st.wa_message ? `?text=${encodeURIComponent(st.wa_message)}` : ''}`, Icon: Wa, ext: true },
    st.call_enabled !== false && digits && { cls: 'ph', label: 'Call us', href: `tel:+${wa}`, Icon: Ph },
    st.mail_enabled !== false && email && { cls: 'ml', label: 'Email us', href: `mailto:${email}?subject=${encodeURIComponent(st.mail_subject || '')}&body=${encodeURIComponent(st.mail_body || '')}`, Icon: Ml },
  ].filter(Boolean)
  if (!items.length) return null

  return (
    <nav className="fc" aria-label="Contact the school">
      {items.map(({ cls, label, href, Icon, ext }, i) => (
        <a key={cls} className={`fc-btn ${cls}`} href={href} style={{ '--d': `${i * 0.35}s` }} aria-label={label} {...(ext ? { target: '_blank', rel: 'noreferrer' } : {})}>
          <Icon />
          <span className="fc-tip">{label}</span>
        </a>
      ))}
    </nav>
  )
}
