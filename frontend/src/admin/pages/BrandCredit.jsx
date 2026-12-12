import { useEffect, useRef, useState } from 'react'
import { api, post, upload } from '../../services/api.js'
import { ImageIcon, UploadIcon, TrashIcon, HeartIcon, AlertIcon, GlobeIcon } from '../components/Icons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'

const IMAGES = [
  { key: 'header_logo', title: 'Header logo', help: 'Shown at the top of every page. PNG, JPG or WebP, up to 2 MB.', dark: false },
  { key: 'footer_logo', title: 'Footer logo', help: 'Shown in the footer (on a dark background). PNG, JPG or WebP, up to 2 MB.', dark: true },
  { key: 'favicon', title: 'Favicon', help: 'The small icon in the browser tab. Square PNG or ICO, up to 512 KB.', dark: false },
]
const MAX_SIZE = { favicon: 512 * 1024 }
const YEAR = new Date().getFullYear()
const TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/x-icon', 'image/vnd.microsoft.icon']

export default function BrandCredit() {
  const [data, setData] = useState(null)
  const [busy, setBusy] = useState('') // image being uploaded
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/brand.php').then((r) => !cancelled && r.site_name !== undefined && setData(r))
    return () => { cancelled = true }
  }, [])

  function showToast(msg) {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  // Upload straight after choosing a file
  async function choose(kind, file) {
    if (!file) return
    if (!TYPES.includes(file.type)) return showToast('Use a PNG, JPG or WebP image')
    if (file.size > (MAX_SIZE[kind] || 2 * 1024 * 1024)) return showToast('The image is too large')
    const body = new FormData()
    body.append('kind', kind)
    body.append('file', file)
    setBusy(kind)
    const res = await upload('/admin/brand-upload.php', body)
    setBusy('')
    if (!res.success) return showToast(res.message || 'Could not upload')
    setData((d) => ({ ...d, [kind]: res.url }))
    showToast('Image saved')
  }

  async function remove(kind) {
    const body = new FormData()
    body.append('kind', kind)
    body.append('remove', '1')
    setBusy(kind)
    const res = await upload('/admin/brand-upload.php', body)
    setBusy('')
    if (!res.success) return showToast(res.message || 'Could not remove')
    setData((d) => ({ ...d, [kind]: '' }))
    showToast('Image removed')
  }

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/brand.php', { site_name: data.site_name, credit_enabled: data.credit_enabled })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    showToast('Brand details saved')
  }

  if (!data) return <div className="skeleton" style={{ height: 320 }} />

  return (
    <>
      <div className="page-head">
        <h1>Brand &amp; Credit</h1>
        <p>Logos, favicon, website name and the footer credit line.</p>
      </div>

      <div className="set-stack">
        <div className="img-grid">
          {IMAGES.map((img, i) => (
            <section key={img.key} className="set-card img-card" style={{ '--i': i }}>
              <h2><ImageIcon /> {img.title}</h2>
              <div className={`img-preview ${img.dark ? 'dark' : ''} ${img.key === 'favicon' ? 'small' : ''}`}>
                {busy === img.key ? <span className="spinner dark" /> : data[img.key] ? <img src={data[img.key]} alt={`${img.title} preview`} /> : <span className="img-empty"><ImageIcon /> No image yet</span>}
              </div>
              <p className="hint">{img.help}</p>
              <div className="img-act">
                <label className="btn-sm primary file-btn">
                  <UploadIcon /> {data[img.key] ? 'Replace' : 'Upload'}
                  <input type="file" accept={img.key === 'favicon' ? 'image/png,image/jpeg,image/webp,image/x-icon' : 'image/png,image/jpeg,image/webp'} disabled={!!busy} onChange={(e) => { choose(img.key, e.target.files[0]); e.target.value = '' }} />
                </label>
                {data[img.key] && <button type="button" className="btn-sm remove" disabled={!!busy} onClick={() => remove(img.key)}><TrashIcon /> Remove</button>}
              </div>
            </section>
          ))}
        </div>

        <form className="set-stack" onSubmit={save}>
          <section className="set-card" style={{ '--i': 3 }}>
            <h2><GlobeIcon /> Website name</h2>
            <div className="fld">
              <label htmlFor="b-name">Website name</label>
              <input id="b-name" value={data.site_name} onChange={(e) => setData({ ...data, site_name: e.target.value })} maxLength={100} required />
            </div>
          </section>

          <section className="set-card" style={{ '--i': 4 }}>
            <h2><HeartIcon /> Credits</h2>
            <label className="perm credit-check">
              <input type="checkbox" checked={data.credit_enabled} onChange={(e) => setData({ ...data, credit_enabled: e.target.checked })} />
              <span className="box" />
              <span>Show <b>Designed &amp; Developed by <a href="https://vetriitsystems.com/" target="_blank" rel="noopener noreferrer">Vetri IT Systems</a></b> in the footer as a separate row</span>
            </label>

            <div className="footer-preview" aria-label="Footer preview">
              <small>Footer preview</small>
              <div className="fp-main">
                {data.footer_logo ? <img src={data.footer_logo} alt="" /> : <span className="fp-logo" />}
                <span>© {YEAR} {data.site_name}. All rights reserved.</span>
              </div>
              <div className={`fp-credit ${data.credit_enabled ? 'show' : ''}`}>
                <span>Designed &amp; Developed by <a href="https://vetriitsystems.com/" target="_blank" rel="noopener noreferrer">Vetri IT Systems</a></span>
              </div>
            </div>

            {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
            <div className="save-bar">
              <button type="submit" className="btn-sm save" disabled={saving}>{saving ? 'Saving...' : 'Save changes'}</button>
            </div>
          </section>
        </form>
      </div>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
