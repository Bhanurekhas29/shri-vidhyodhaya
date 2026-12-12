import { useEffect, useRef, useState } from 'react'

// Wrapper that adds the "in" class once it scrolls into view (for entrance animations)
export default function Reveal({ className = '', children, as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return setShown(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.1 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return <Tag ref={ref} className={`${className} ${shown ? 'in' : ''}`} {...rest}>{children}</Tag>
}
