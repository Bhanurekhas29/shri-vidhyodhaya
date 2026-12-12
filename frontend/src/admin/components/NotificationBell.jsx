import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { post } from '../../services/api.js'
import { BellIcon, SoundOnIcon, SoundOffIcon, CheckIcon } from './Icons.jsx'

const SOUND_KEY = 'adminBellSound'

// Two short soft beeps (no sound file needed)
function beep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    ;[0, 0.18].forEach((delay, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = i ? 1175 : 880
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay)
      gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + delay + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + 0.16)
      osc.connect(gain).connect(ctx.destination)
      osc.start(ctx.currentTime + delay)
      osc.stop(ctx.currentTime + delay + 0.18)
    })
    setTimeout(() => ctx.close(), 700)
  } catch { /* browser blocked audio until the page is clicked: ignore */ }
}

// Bell in the top bar: new enquiries, sound on/off, mark all as read
export default function NotificationBell({ summary, onChanged }) {
  const { count, latest } = summary
  const [open, setOpen] = useState(false)
  const [sound, setSound] = useState(() => localStorage.getItem(SOUND_KEY) !== 'off')
  const [busy, setBusy] = useState(false)
  const ref = useRef(null)
  const lastCount = useRef(null)

  // Play the sound when the count goes up after the first load
  useEffect(() => {
    if (lastCount.current !== null && count > lastCount.current && sound) beep()
    lastCount.current = count
  }, [count, sound])

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return
    const onClick = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  function toggleSound() {
    const next = !sound
    setSound(next)
    localStorage.setItem(SOUND_KEY, next ? 'on' : 'off')
    if (next) beep() // let the admin hear what it sounds like
  }

  async function markAll() {
    setBusy(true)
    await post('/admin/enquiries-mark-read.php')
    setBusy(false)
    onChanged()
  }

  return (
    <div className="bell" ref={ref}>
      <button className="icon-btn bell-btn" onClick={() => setOpen(!open)} aria-label={`Notifications${count ? `, ${count} new` : ''}`} aria-expanded={open} aria-haspopup="menu">
        <BellIcon />
        {count > 0 && <em className="bell-count">{count > 99 ? '99+' : count}</em>}
      </button>

      {open && (
        <div className="bell-menu" role="menu">
          <div className="bell-head">
            <b>Notifications</b>
            <button type="button" className="bell-sound" onClick={toggleSound} aria-pressed={sound} title={sound ? 'Turn sound off' : 'Turn sound on'}>
              {sound ? <SoundOnIcon /> : <SoundOffIcon />}
              <span>Sound {sound ? 'on' : 'off'}</span>
            </button>
          </div>

          {latest.length === 0 ? (
            <p className="bell-empty">You're all caught up. No new enquiries.</p>
          ) : (
            <ul className="bell-list">
              {latest.map((n) => (
                <li key={n.id}>
                  <Link to="/admin/enquiries" onClick={() => setOpen(false)}>
                    <b>{n.name}</b>
                    <small>{n.type === 'admission' ? 'Admission enquiry' : 'Contact message'}</small>
                    <span>{n.message}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="bell-foot">
            <button type="button" className="link-btn" onClick={markAll} disabled={busy || count === 0}><CheckIcon /> Mark all as read</button>
            <Link to="/admin/enquiries" className="link-btn" onClick={() => setOpen(false)}>View all</Link>
          </div>
        </div>
      )}
    </div>
  )
}
