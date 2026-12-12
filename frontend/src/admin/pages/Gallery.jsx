import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { HomeIcon, ImageIcon, InfoIcon, PlusIcon, TrashIcon, AlertIcon, ArrowUpIcon, ArrowDownIcon, BookIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import ImagePicker from '../components/ImagePicker.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/gallery-admin.css'

const MAX_PHOTOS = 300
const MAX_CATS = 12
const PER_PAGE = 10

// Move item i by d places in a list
function moved(list, i, d) {
  const out = [...list]
  ;[out[i], out[i + d]] = [out[i + d], out[i]]
  return out
}

export default function Gallery() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const [picking, setPicking] = useState(false)
  const [filter, setFilter] = useState('all')
  const [page, setPage] = useState(1)
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/gallery.php').then((r) => { if (!cancelled && r.gallery) setF(r.gallery) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })
  const editCat = (i, patch) => setF({ ...f, categories: f.categories.map((c, n) => (n === i ? { ...c, ...patch } : c)) })
  const editPhoto = (i, patch) => setF((cur) => ({ ...cur, photos: cur.photos.map((p, n) => (n === i ? { ...p, ...patch } : p)) }))
  const addCat = () => setF({ ...f, categories: [...f.categories, { key: `cat-${Date.now().toString(36)}`, label: '', enabled: true }] })
  const delCat = (i) => {
    const key = f.categories[i].key
    setF({ ...f, categories: f.categories.filter((_, n) => n !== i), photos: f.photos.map((p) => (p.category === key ? { ...p, category: '' } : p)) })
  }
  const addPhoto = (im) => setF((cur) => (cur.photos.length >= MAX_PHOTOS ? cur : { ...cur, photos: [...cur.photos, { photo: { file: im.file, url: im.url }, tag: '', title: '', text: '', category: '', class: '', show: true, pinned: true, used_in: [] }] }))

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/gallery.php', { ...f, page_size: Number(f.page_size), photos: f.photos.map((p) => ({ ...p, photo: p.photo.file })) })
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Gallery saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  // Photos shown in the list (the filter only helps while editing)
  const all = f.photos.map((p, i) => ({ p, i })).filter(({ p }) => filter === 'all' || (filter === '_hidden' ? !p.show : p.category === filter))
  const pages = Math.max(1, Math.ceil(all.length / PER_PAGE))
  const cur = Math.min(page, pages)
  const rows = all.slice((cur - 1) * PER_PAGE, cur * PER_PAGE)
  const goTo = (n) => { setPage(Math.min(Math.max(n, 1), pages)); document.getElementById('g-photos')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const pager = pages > 1 && (
    <nav className="gla-pager" aria-label="Photo pages">
      <span>Showing {(cur - 1) * PER_PAGE + 1}–{Math.min(cur * PER_PAGE, all.length)} of {all.length}</span>
      <div>
        <button type="button" onClick={() => goTo(cur - 1)} disabled={cur === 1}>Previous</button>
        {Array.from({ length: pages }, (_, n) => n + 1).map((n) => (
          <button type="button" key={n} className={n === cur ? 'on' : ''} onClick={() => goTo(n)} aria-label={`Page ${n}`} aria-current={n === cur ? 'page' : undefined}>{n}</button>
        ))}
        <button type="button" onClick={() => goTo(cur + 1)} disabled={cur === pages}>Next</button>
      </div>
    </nav>
  )

  return (
    <>
      <div className="page-head gla-head">
        <div>
          <h1>Gallery</h1>
          <p>The Gallery page: heading, filter categories and photos. Photos are found automatically: every image used on the website appears here, and an image removed from the website leaves the Gallery. Use “Show in Gallery” to hide a photo. The small tag shows on each photo; the title and description show on hover and in the big preview.</p>
        </div>
        {f.photos.length < MAX_PHOTOS && <button type="button" className="fs-add gla-add" onClick={() => setPicking(true)}><PlusIcon /> Add from library</button>}
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Heading" sub="The pill, the big heading, the green line and a short paragraph. Put *stars* around pink words." />
          <label className="switch-row">
            <span>Show this page content<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
          <div className="fld">
            <label htmlFor="g-l">Label <span className="opt">(small purple pill)</span></label>
            <input id="g-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="g-h">Heading</label>
            <input id="g-h" value={f.heading} onChange={set('heading')} maxLength={80} />
          </div>
          <div className="fld">
            <label htmlFor="g-tg">Green line</label>
            <input id="g-tg" value={f.tagline} onChange={set('tagline')} maxLength={70} />
          </div>
          <div className="fld">
            <label htmlFor="g-t">Short text</label>
            <textarea id="g-t" rows={3} value={f.text} onChange={set('text')} maxLength={300} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="g-all">First tab name</label>
              <input id="g-all" value={f.all_label} onChange={set('all_label')} maxLength={20} />
            </div>
            <div className="fld">
              <label htmlFor="g-ps">Photos shown at first <span className="opt">(4 to 24, “Load more” adds this many)</span></label>
              <input id="g-ps" type="number" min={4} max={24} value={f.page_size} onChange={set('page_size')} />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={BookIcon} color="blue" title="Filter categories" sub="Each one becomes a tab. A tab with no photos stays hidden for visitors." />
          <div className="gla-rows">
            {f.categories.map((c, i) => (
              <div className={`gla-row gla-cat ${c.enabled ? '' : 'off'}`} key={c.key}>
                <span className="gla-num">{i + 1}</span>
                <div className="fld">
                  <input aria-label={`Category ${i + 1} name`} value={c.label} onChange={(e) => editCat(i, { label: e.target.value })} maxLength={40} placeholder="Category name" />
                </div>
                <label className="gla-sw">
                  <input type="checkbox" className="switch" checked={c.enabled} onChange={(e) => editCat(i, { enabled: e.target.checked })} /> Show
                </label>
                <div className="gla-act">
                  <button type="button" onClick={() => setF({ ...f, categories: moved(f.categories, i, -1) })} disabled={i === 0} aria-label="Move up"><ArrowUpIcon /></button>
                  <button type="button" onClick={() => setF({ ...f, categories: moved(f.categories, i, 1) })} disabled={i === f.categories.length - 1} aria-label="Move down"><ArrowDownIcon /></button>
                  <button type="button" className="del" onClick={() => delCat(i)} aria-label="Remove category"><TrashIcon /></button>
                </div>
              </div>
            ))}
          </div>
          {f.categories.length < MAX_CATS && <button type="button" className="fs-add gla-add" onClick={addCat}><PlusIcon /> Add category</button>}
        </section>

        <section className="set-card" id="g-photos" style={{ '--i': 2 }}>
          <SectionHead icon={ImageIcon} color="pink" title="Photos" sub="Found automatically from the website. Photos without a category show only under the first tab. Graphics and portraits start hidden." />
          <p className="gla-count">{f.photos.length} of {MAX_PHOTOS} photos</p>
          <div className="fld">
            <label htmlFor="g-f">Show in this list</label>
            <select id="g-f" value={filter} onChange={(e) => { setFilter(e.target.value); setPage(1) }}>
              <option value="all">All photos</option>
              <option value="_hidden">Hidden from the Gallery</option>
              {f.categories.map((c) => <option key={c.key} value={c.key}>{c.label || 'Unnamed category'}</option>)}
            </select>
          </div>
          {pager}
          <div className="gla-rows">
            {rows.map(({ p, i }) => (
              <div className={`gla-row gla-photo ${p.show ? '' : 'off'}`} key={p.photo.file}>
                <img src={p.photo.url} alt="" />
                <div className="gla-fields">
                  <div className="fld">
                    <label htmlFor={`g-tag${i}`}>Tag</label>
                    <input id={`g-tag${i}`} value={p.tag} onChange={(e) => editPhoto(i, { tag: e.target.value })} maxLength={25} placeholder="STEM LAB" />
                  </div>
                  <div className="fld">
                    <label htmlFor={`g-cap${i}`}>Title <span className="opt">(shows on hover)</span></label>
                    <input id={`g-cap${i}`} value={p.title} onChange={(e) => editPhoto(i, { title: e.target.value })} maxLength={60} />
                  </div>
                  <div className="fld gla-wide">
                    <label htmlFor={`g-txt${i}`}>Description <span className="opt">(short, shows on hover)</span></label>
                    <input id={`g-txt${i}`} value={p.text} onChange={(e) => editPhoto(i, { text: e.target.value })} maxLength={140} />
                  </div>
                  <div className="fld">
                    <label htmlFor={`g-cat${i}`}>Category</label>
                    <select id={`g-cat${i}`} value={p.category} onChange={(e) => editPhoto(i, { category: e.target.value })}>
                      <option value="">No category</option>
                      {f.categories.map((c) => <option key={c.key} value={c.key}>{c.label || 'Unnamed category'}</option>)}
                    </select>
                  </div>
                  <div className="fld">
                    <label htmlFor={`g-cls${i}`}>Class</label>
                    <select id={`g-cls${i}`} value={p.class || ''} onChange={(e) => editPhoto(i, { class: e.target.value })}>
                      <option value="">School-wide</option>
                      {(f.classes || []).map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                    </select>
                  </div>
                <div className="fld gla-wide gla-flags">
                  <label className="gla-sw"><input type="checkbox" className="switch" checked={p.show} onChange={(e) => editPhoto(i, { show: e.target.checked })} /> Show in Gallery</label>
                  <label className="gla-sw"><input type="checkbox" className="switch" checked={p.pinned} onChange={(e) => editPhoto(i, { pinned: e.target.checked })} /> Keep even if not used on the website</label>
                  <small className="opt">{p.used_in.length ? `Used in: ${p.used_in.join(', ')}` : 'Not used on the website now'}</small>
                </div>
                </div>
                <div className="gla-act">
                  <button type="button" onClick={() => setF({ ...f, photos: moved(f.photos, i, -1) })} disabled={i === 0} aria-label="Move earlier"><ArrowUpIcon /></button>
                  <button type="button" onClick={() => setF({ ...f, photos: moved(f.photos, i, 1) })} disabled={i === f.photos.length - 1} aria-label="Move later"><ArrowDownIcon /></button>
                  <button type="button" className="del" onClick={() => setF({ ...f, photos: f.photos.filter((_, n) => n !== i) })} aria-label="Remove photo"><TrashIcon /></button>
                </div>
              </div>
            ))}
          </div>
          {pager}
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            {f.photos.length < MAX_PHOTOS && <button type="button" className="fs-add gla-add" onClick={() => setPicking(true)}><PlusIcon /> Add from library</button>}
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Gallery'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
      {picking && (
        <ImagePicker
          picked={f.photos.map((p) => p.photo.file)}
          room={MAX_PHOTOS - f.photos.length}
          max={MAX_PHOTOS}
          onClose={() => setPicking(false)}
          onAdd={addPhoto}
        />
      )}
    </>
  )
}
