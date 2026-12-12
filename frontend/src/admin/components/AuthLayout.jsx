import { useEffect } from 'react'
import { SITE_NAME_MAIN, SITE_NAME_SUB, LOGO } from '../../config/site.js'
import '../styles/auth.css'

// Shared screen for login, forgot and reset password
export default function AuthLayout({ title, subtitle, children }) {
  useEffect(() => { document.title = 'Admin Login | Shri Vidhyodhaya' }, [])
  return (
    <div className="auth-page">
      {/* Brand side with floating shapes */}
      <aside className="auth-brand">
        <span className="shape s1" />
        <span className="shape s2" />
        <span className="shape s3" />
        <span className="shape s4" />
        <span className="shape s5" />
        <span className="shape s6" />
        <span className="ring" />

        <div className="auth-brand-inner">
          <div className="auth-logo">
            <img src={LOGO} alt="School logo" />
          </div>
          <h1>
            <span className="bn-main">{SITE_NAME_MAIN}</span>
            <span className="bn-sub">{SITE_NAME_SUB}</span>
          </h1>
          <p className="label">Admin Panel</p>
        </div>
      </aside>

      {/* Form side */}
      <main className="auth-main">
        <section className="auth-card">
          <div className="auth-bar" />
          <h2>{title}</h2>
          <p className="auth-sub">{subtitle}</p>
          {children}
        </section>
      </main>
    </div>
  )
}
