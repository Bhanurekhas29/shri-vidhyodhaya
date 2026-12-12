import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import TagInput from '../components/TagInput.jsx'
import { TrendIcon, FileTextIcon, SearchIcon, AlertIcon, CheckIcon } from '../components/Icons.jsx'
import '../styles/forms.css'
import '../styles/settings.css'

const TITLE_GOOD = 60
const DESC_GOOD = 160

// Counter colour: green when in the good range, amber when long
function counterClass(len, good) {
  return len === 0 ? '' : len > good ? 'warn' : 'ok'
}

export default function SeoSettings() {
  const [pages, setPages] = useState(null) // what is on screen
  const [saved, setSaved] = useState(null) // what is saved (to spot changes)
  const [active, setActive] = useState(0)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/seo.php').then((r) => {
      if (cancelled || !r.pages) return
      setPages(r.pages)
      setSaved(JSON.stringify(r.pages))
    })
    return () => { cancelled = true }
  }, [])

  function showToast(msg) {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  if (!pages) return <div className="skeleton" style={{ height: 380 }} />

  const savedPages = JSON.parse(saved)
  const page = pages[active]
  const changed = (i) => JSON.stringify(pages[i]) !== JSON.stringify(savedPages[i])

  function update(patch) {
    setPages(pages.map((p, i) => (i === active ? { ...p, ...patch } : p)))
    setErrors({})
  }

  async function save(e) {
    e.preventDefault()
    // Meta title and description are required
    const errs = {}
    if (!page.meta_title.trim()) errs.meta_title = 'Meta title is required'
    if (!page.meta_description.trim()) errs.meta_description = 'Meta description is required'
    if (Object.keys(errs).length) return setErrors(errs)

    setSaving(true)
    const res = await post('/admin/seo.php', { ...page })
    setSaving(false)
    if (!res.success) return setErrors(res.errors || { form: res.message })
    const next = JSON.parse(saved)
    next[active] = page
    setSaved(JSON.stringify(next))
    showToast(`${page.name} SEO saved`)
  }

  const titleLen = page.meta_title.length
  const descLen = page.meta_description.length

  return (
    <>
      <div className="page-head">
        <h1>SEO Settings</h1>
        <p>Search engine details for each page. Meta title and meta description are required.</p>
      </div>

      <div className="tabs seo-tabs" role="tablist">
        {pages.map((p, i) => {
          const complete = savedPages[i].meta_title && savedPages[i].meta_description
          return (
            <button key={p.key} role="tab" aria-selected={active === i} className={`tab ${active === i ? 'on' : ''}`} onClick={() => { setActive(i); setErrors({}) }}>
              {p.name}
              {changed(i) ? <i className="dot edit" title="Unsaved changes" /> : <i className={`dot ${complete ? 'done' : 'todo'}`} title={complete ? 'Complete' : 'Needs meta title and description'} />}
            </button>
          )
        })}
      </div>

      <form key={page.key} className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <h2><SearchIcon /> Meta tags</h2>

          <div className="fld">
            <label htmlFor="s-title">Meta title <span className="req">*</span></label>
            <input id="s-title" className={errors.meta_title ? 'bad' : ''} value={page.meta_title} onChange={(e) => update({ meta_title: e.target.value })} maxLength={100} placeholder={`${page.name} | Shri Vidhyodhaya School`} />
            <span className={`counter ${counterClass(titleLen, TITLE_GOOD)}`}>{titleLen}/{TITLE_GOOD} characters (best under {TITLE_GOOD})</span>
            {errors.meta_title && <span className="err" role="alert">{errors.meta_title}</span>}
          </div>

          <div className="fld">
            <label htmlFor="s-desc">Meta description <span className="req">*</span></label>
            <textarea id="s-desc" rows={3} className={errors.meta_description ? 'bad' : ''} value={page.meta_description} onChange={(e) => update({ meta_description: e.target.value })} maxLength={300} placeholder="A short summary of this page for search results." />
            <span className={`counter ${counterClass(descLen, DESC_GOOD)}`}>{descLen}/{DESC_GOOD} characters (best under {DESC_GOOD})</span>
            {errors.meta_description && <span className="err" role="alert">{errors.meta_description}</span>}
          </div>

          <div className="serp" aria-label="Search result preview">
            <small>Search result preview</small>
            <span className="serp-url">yourschool.com › {page.key === 'home' ? '' : page.key}</span>
            <b className="serp-title">{page.meta_title || 'Your meta title appears here'}</b>
            <span className="serp-desc">{page.meta_description || 'Your meta description appears here. Keep it clear and helpful.'}</span>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <h2><TrendIcon /> Keywords</h2>
          <TagInput id="s-primary" label="Primary keywords" tags={page.primary_keywords} onChange={(t) => update({ primary_keywords: t })} max={15} placeholder="e.g. best primary school in Chennai" />
          <TagInput id="s-secondary" label="Secondary keywords" tags={page.secondary_keywords} onChange={(t) => update({ secondary_keywords: t })} max={30} placeholder="e.g. nursery admission, LKG, UKG" />
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <h2><FileTextIcon /> SEO content</h2>
          <div className="fld">
            <label htmlFor="s-content">Page content for search engines</label>
            <textarea id="s-content" rows={7} value={page.seo_content} onChange={(e) => update({ seo_content: e.target.value })} maxLength={5000} placeholder="Helpful text for this page that uses your keywords naturally." />
            <span className="hint">{page.seo_content.length}/5000 characters. Plain text only.</span>
            {errors.seo_content && <span className="err" role="alert">{errors.seo_content}</span>}
          </div>
          {errors.form && <p className="form-err" role="alert"><AlertIcon /> {errors.form}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}>{saving ? 'Saving...' : `Save ${page.name} SEO`}</button>
            {!changed(active) && page.meta_title && <span className="saved-note"><CheckIcon /> Saved</span>}
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
