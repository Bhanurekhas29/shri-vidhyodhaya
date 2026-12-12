import { useEffect, useState } from 'react'
import { api } from './api.js'

// Courses page content is loaded once and kept
let cache = null

export function useCourses() {
  const [courses, setCourses] = useState(cache)

  useEffect(() => {
    if (cache) return
    let cancelled = false
    api('/public/courses.php').then((res) => {
      if (!res.switcher) return
      cache = res
      if (!cancelled) setCourses(res)
    })
    return () => { cancelled = true }
  }, [])

  return courses
}
