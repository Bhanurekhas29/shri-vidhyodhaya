import { useState } from 'react'
import { CloseIcon } from './Icons.jsx'

// Type a keyword and press Enter or comma to add it as a chip
export default function TagInput({ id, label, tags, onChange, max = 15, placeholder }) {
  const [text, setText] = useState('')

  function add(raw) {
    const items = raw.split(',').map((t) => t.trim()).filter(Boolean)
    const next = [...tags]
    for (const t of items) {
      if (next.length < max && !next.some((n) => n.toLowerCase() === t.toLowerCase())) next.push(t.slice(0, 60))
    }
    onChange(next)
    setText('')
  }

  function onKeyDown(e) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      if (text.trim()) add(text)
    } else if (e.key === 'Backspace' && !text && tags.length) {
      onChange(tags.slice(0, -1))
    }
  }

  return (
    <div className="fld">
      <label htmlFor={id}>{label}</label>
      <div className="tag-box" onClick={() => document.getElementById(id)?.focus()}>
        {tags.map((t) => (
          <span key={t} className="tag">
            {t}
            <button type="button" onClick={() => onChange(tags.filter((x) => x !== t))} aria-label={`Remove ${t}`}><CloseIcon /></button>
          </span>
        ))}
        <input id={id} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onKeyDown} onBlur={() => text.trim() && add(text)} placeholder={tags.length ? '' : placeholder} disabled={tags.length >= max} autoComplete="off" />
      </div>
      <span className="hint">{tags.length}/{max} keywords. Press Enter or comma after each one.</span>
    </div>
  )
}
