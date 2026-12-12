import { useEffect, useState } from 'react'
import { api } from './api.js'

// Home page content is loaded once and kept
let cache = null

export function useHome() {
  const [home, setHome] = useState(cache)

  useEffect(() => {
    if (cache) return
    let cancelled = false
    api('/public/home.php').then((res) => {
      if (!res.hero) return
      cache = res
      if (!cancelled) setHome(res)
    })
    return () => { cancelled = true }
  }, [])

  return home
}
