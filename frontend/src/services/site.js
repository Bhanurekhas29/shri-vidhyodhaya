import { useEffect, useState } from 'react'
import { api } from './api.js'

// Brand and header details are loaded once and shared by every page
let cache = null

export function useSite() {
  const [site, setSite] = useState(cache)

  useEffect(() => {
    if (cache) return
    let cancelled = false
    api('/public/site.php').then((res) => {
      if (!res.header) return
      cache = res
      if (!cancelled) setSite(res)
    })
    return () => { cancelled = true }
  }, [])

  return site
}
