import { useEffect, useState } from 'react'
import { api } from './api.js'

// Gallery page content is loaded once and kept
let cache = null

export function useGallery() {
  const [gallery, setGallery] = useState(cache)

  useEffect(() => {
    if (cache) return
    let cancelled = false
    api('/public/gallery.php').then((res) => {
      if (!res.gallery) return
      cache = res.gallery
      if (!cancelled) setGallery(res.gallery)
    })
    return () => { cancelled = true }
  }, [])

  return gallery
}
