import { useEffect, useState } from 'react'
import { api, upload } from '../../services/api.js'
import { ImageIcon, PlusIcon, AlertIcon, CloseIcon } from './Icons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/modal.css'
import '../styles/image-picker.css'

// Pop-up to pick an image from the library or upload a new one.
// single: closes after one image is chosen
export default function ImagePicker({ picked, room, max, single = false, onAdd, onClose }) {
  const [images, setImages] = useState(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')

  useEffect(() => {
    let cancelled = false
    api('/admin/media-list.php').then((r) => { if (!cancelled) setImages(r.images || []) })
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => { cancelled = true; document.removeEventListener('keydown', onKey) }
  }, [onClose])

  async function onFile(e) {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    setErr('')
    setBusy(true)
    const fd = new FormData()
    fd.append('folder', 'pages')
    fd.append('file', file)
    const res = await upload('/admin/media-upload.php', fd)
    setBusy(false)
    if (!res.success) return setErr(res.message || 'Upload failed')
    setImages((list) => [{ file: res.file, url: res.url, thumb: res.thumb }, ...(list || [])])
    if (room > 0) { onAdd({ file: res.file, url: res.url }); if (single) onClose() }
  }

  return (
    <div className="mdl-bg" onClick={onClose}>
      <div className="mdl pick" role="dialog" aria-modal="true" aria-label="Choose images" onClick={(e) => e.stopPropagation()}>
        <div className="mdl-head">
          <span className="mdl-ico"><ImageIcon /></span>
          <h3>Choose images</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><CloseIcon /></button>
        </div>
        <div className="mdl-body">
          <div className="pick-bar">
            <p className="mdl-hint">{room > 0 ? (single ? 'Click a picture to use it.' : `You can add ${room} more.`) : `All ${max} slots are used. Remove one first.`}</p>
            <label className="btn-sm file-btn">
              <PlusIcon /> {busy ? 'Uploading...' : 'Upload new'}
              <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onFile} disabled={busy} />
            </label>
          </div>
          {err && <p className="form-err" role="alert"><AlertIcon /> {err}</p>}
          {!images ? <div className="skeleton" style={{ height: 200 }} /> : (
            <div className="pick-grid">
              {images.map((im) => {
                const used = picked.includes(im.file)
                return (
                  <button type="button" key={im.file} className={`pick-img ${used ? 'used' : ''}`} disabled={used || room <= 0} onClick={() => { onAdd(im); if (single) onClose() }}>
                    <img src={im.thumb} alt="" loading="lazy" />
                    {used && <span>Added</span>}
                  </button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
