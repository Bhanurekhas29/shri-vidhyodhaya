// Scroll to a section by its id, then correct the position while the page settles
// (lazy pictures and fade-ins change the page height, so the first jump can land short)
export function scrollToHash(id) {
  let stopped = false
  const stop = () => { stopped = true }
  window.addEventListener('wheel', stop, { once: true, passive: true })
  window.addEventListener('touchstart', stop, { once: true, passive: true })

  const fix = () => {
    const el = document.getElementById(id)
    if (stopped || !el) return
    const want = parseFloat(getComputedStyle(el).scrollMarginTop) || 0
    if (Math.abs(el.getBoundingClientRect().top - want) > 4) el.scrollIntoView({ block: 'start' })
  }

  // The section may not exist yet (data still loading): wait for it, then jump
  let waited = 0
  const first = () => {
    if (document.getElementById(id)) {
      fix()
      ;[400, 900, 1600, 2600].forEach((ms) => setTimeout(fix, ms))
    } else if (waited < 3000) {
      waited += 150
      setTimeout(first, 150)
    }
  }
  first()
}
