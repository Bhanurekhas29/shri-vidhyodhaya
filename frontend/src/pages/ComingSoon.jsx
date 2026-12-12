import { useLocation } from 'react-router-dom'

// Temporary public page until its sections are built
export default function ComingSoon() {
  const { pathname } = useLocation()
  const name = pathname === '/' ? 'Home' : pathname.slice(1).replace(/^\w/, (c) => c.toUpperCase())

  return (
    <main style={{ padding: '72px 24px', textAlign: 'center', minHeight: '60vh' }}>
      <h1>{name}</h1>
      <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>This page is coming soon.</p>
    </main>
  )
}
