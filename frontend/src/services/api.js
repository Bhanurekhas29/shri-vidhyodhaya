// Base URL of the PHP backend (set VITE_API_URL in .env to change)
const API_URL = import.meta.env.VITE_API_URL || '/api'

// Call the backend and always return an object (never throws)
export async function api(path, options = {}) {
  try {
    const res = await fetch(`${API_URL}${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
    // Session ended while using the admin: go back to login
    if (res.status === 401 && path.startsWith('/admin/')) {
      window.location.assign('/admin/login')
    }
    return await res.json()
  } catch {
    return { success: false, message: 'Cannot reach the server. Please try again.' }
  }
}

// Download a file from the backend (like the Excel export)
export async function download(path, fallbackName) {
  try {
    const res = await fetch(`${API_URL}${path}`)
    if (res.status === 401) {
      window.location.assign('/admin/login')
      return { success: false }
    }
    if (!res.ok || (res.headers.get('Content-Type') || '').includes('json')) {
      return { success: false, message: 'Could not download the file' }
    }
    const name = /filename="([^"]+)"/.exec(res.headers.get('Content-Disposition') || '')?.[1] || fallbackName
    const url = URL.createObjectURL(await res.blob())
    const link = document.createElement('a')
    link.href = url
    link.download = name
    link.click()
    URL.revokeObjectURL(url)
    return { success: true }
  } catch {
    return { success: false, message: 'Cannot reach the server. Please try again.' }
  }
}

// Upload a file (FormData); the browser sets the content type
export async function upload(path, formData) {
  try {
    const res = await fetch(`${API_URL}${path}`, { method: 'POST', body: formData })
    if (res.status === 401) window.location.assign('/admin/login')
    return await res.json()
  } catch {
    return { success: false, message: 'Cannot reach the server. Please try again.' }
  }
}

// Shortcut for sending JSON with POST
export function post(path, data = {}) {
  return api(path, { method: 'POST', body: JSON.stringify(data) })
}
