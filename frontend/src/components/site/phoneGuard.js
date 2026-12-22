import { useRef, useState, useEffect } from 'react'

// Mobile number box: blocks letters and the 11th digit, and shows a short message
export function usePhoneGuard() {
  const [hint, setHint] = useState('')
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  const flash = (msg) => {
    setHint(msg)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setHint(''), 2800)
  }

  // Runs on every key press, before the character reaches the box
  const onKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return // Backspace, arrows, Tab etc. pass
    if (!/\d/.test(e.key)) { e.preventDefault(); return flash('Only numbers are allowed') }
    const el = e.target
    const typed = el.value.replace(/\D/g, '').length
    const selected = el.selectionEnd - el.selectionStart
    if (typed >= 10 && selected === 0) { e.preventDefault(); flash('Only 10 digits are allowed') }
  }

  return { hint, flash, onKeyDown }
}
