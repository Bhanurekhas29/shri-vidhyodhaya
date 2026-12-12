import { useState } from 'react'
import { LockIcon, EyeIcon, EyeOffIcon } from './Icons.jsx'
import '../styles/auth.css'

// Password box with a show / hide button
export default function PasswordInput({ id, label, value, onChange, autoComplete, required = true, placeholder = '••••••••' }) {
  const [show, setShow] = useState(false)

  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="auth-input">
        <span className="auth-input-icon"><LockIcon /></span>
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          placeholder={placeholder}
          required={required}
        />
        <button
          type="button"
          className="auth-eye"
          onClick={() => setShow(!show)}
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
    </div>
  )
}
