import { useEffect, useState } from 'react'
import { api } from './api.js'

// About page content is loaded once and kept
let cache = null

export function useAbout() {
  const [about, setAbout] = useState(cache)

  useEffect(() => {
    if (cache) return
    let cancelled = false
    api('/public/about.php').then((res) => {
      if (!res.hero) return
      cache = res
      if (!cancelled) setAbout(res)
    })
    return () => { cancelled = true }
  }, [])

  return about
}
