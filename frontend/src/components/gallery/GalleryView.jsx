import { useEffect, useRef, useState } from 'react'
import Reveal from '../home/Reveal.jsx'
import './gallery.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const StarIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.300l-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.9z" /></svg>
const Arrow = ({ dir }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={dir === 'l' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>
const Zoom = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4M11 8v6M8 11h6" /></svg>
const Close = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.400" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>

// Big preview of one photo with next / previous
function Lightbox({ list, index, onClose, onMove, classLabel }) {
  const p = list[index]
  const closeRef = useRef(null)

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onMove(-1)
      if (e.key === 'ArrowRight') onMove(1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [onClose, onMove])

  return (
    <div className="gal-lb" role="dialog" aria-modal="true" aria-label="Photo preview" onClick={onClose}>
      <button type="button" ref={closeRef} className="gal-lb-x" onClick={onClose} aria-label="Close preview"><Close /></button>
      {list.length > 1 && <button type="button" className="gal-lb-nav l" onClick={(e) => { e.stopPropagation(); onMove(-1) }} aria-label="Previous photo"><Arrow dir="l" /></button>}
      <figure onClick={(e) => e.stopPropagation()}>
        <img key={p.photo.file} src={p.photo.url} alt={p.title || p.tag} />
        <figcaption>
          <div>
            {(p.tag || classLabel(p)) && <small>{[p.tag, classLabel(p)].filter(Boolean).join(' · ')}</small>}
            {p.title && <b>{p.title}</b>}
            {p.text && <p>{p.text}</p>}
          </div>
          <span>{index + 1} / {list.length}</span>
        </figcaption>
      </figure>
      {list.length > 1 && <button type="button" className="gal-lb-nav r" onClick={(e) => { e.stopPropagation(); onMove(1) }} aria-label="Next photo"><Arrow dir="r" /></button>}
    </div>
  )
}

// Gallery: heading, category tabs, photo grid with "load more" and a big preview
export default function GalleryView({ data }) {
  const [cat, setCat] = useState('all')
  const [cls, setCls] = useState('all')
  const [shown, setShown] = useState(data.page_size)
  const [open, setOpen] = useState(null)

  // Tabs: only enabled categories that have photos
  const tabs = data.categories.filter((c) => c.enabled && data.photos.some((p) => p.category === c.key))
  const active = tabs.some((t) => t.key === cat) ? cat : 'all'
  // Class tabs: only classes that have photos (a general Grades 1-5 photo counts for every grade)
  const isGrade = (k) => /^g[1-5]$/.test(k)
  const inClass = (p, k) => p.class === k || (isGrade(k) && p.class === 'grade')
  const classTabs = (data.classes || []).filter((c) => c.key !== 'grade' && data.photos.some((p) => inClass(p, c.key)))
  const activeCls = classTabs.some((c) => c.key === cls) ? cls : 'all'
  const byCat = active === 'all' ? data.photos : data.photos.filter((p) => p.category === active)
  const list = activeCls === 'all' ? byCat : byCat.filter((p) => inClass(p, activeCls))
  const classLabel = (p) => (data.classes || []).find((c) => c.key === p.class)?.label.replace(' (general)', '') || ''
  const visible = list.slice(0, shown)

  const pick = (key) => { setCat(key); setShown(data.page_size); setOpen(null) }
  const pickClass = (key) => { setCls(key); setShown(data.page_size); setOpen(null) }
  const move = (d) => setOpen((i) => (i === null ? i : (i + d + list.length) % list.length))
  const close = () => setOpen(null)
  const tagOf = (p) => p.tag || data.categories.find((c) => c.key === p.category)?.label || ''

  return (
    <>
      <Reveal as="section" className="gal-head" aria-label="Gallery">
        {data.label && <p className="gal-pill"><StarIcon /> {data.label}</p>}
        <h1><Heading text={data.heading} /></h1>
        {data.tagline && <p className="gal-tag">{data.tagline}</p>}
        {data.text && <p className="gal-text">{data.text}</p>}
        {tabs.length > 0 && (
          <div className="gal-tabs" role="tablist" aria-label="Choose a photo category">
            <button type="button" role="tab" aria-selected={active === 'all'} className={active === 'all' ? 'on' : ''} onClick={() => pick('all')}>{data.all_label}</button>
            {tabs.map((t) => (
              <button key={t.key} type="button" role="tab" aria-selected={active === t.key} className={active === t.key ? 'on' : ''} onClick={() => pick(t.key)}>{t.label}</button>
            ))}
          </div>
        )}
        {classTabs.length > 0 && (
          <div className="gal-tabs gal-tabs-class" role="tablist" aria-label="Choose a class">
            <button type="button" role="tab" aria-selected={activeCls === 'all'} className={activeCls === 'all' ? 'on' : ''} onClick={() => pickClass('all')}>All classes</button>
            {classTabs.map((t) => (
              <button key={t.key} type="button" role="tab" aria-selected={activeCls === t.key} className={activeCls === t.key ? 'on' : ''} onClick={() => pickClass(t.key)}>{t.label}</button>
            ))}
          </div>
        )}
      </Reveal>

      <section className="gal-body">
        {list.length === 0 ? (
          <p className="gal-empty">Photos will be added soon.</p>
        ) : (
          <>
            <div className="gal-grid" key={active + activeCls}>
              {visible.map((p, i) => (
                <button type="button" key={p.photo.file} className="gal-card" style={{ '--d': `${(i % data.page_size) * 70}ms` }} onClick={() => setOpen(i)} aria-label={`Open photo: ${p.title || tagOf(p)}`}>
                  <img src={p.photo.url} alt={p.title || tagOf(p)} loading="lazy" decoding="async" />
                  {tagOf(p) && <span className="gal-chip">{tagOf(p)}</span>}
                  {classLabel(p) && <span className="gal-cls">{classLabel(p)}</span>}
                  {p.title && <span className="gal-cap">{p.title}</span>}
                  <span className="gal-ov" aria-hidden="true">
                    <b>{p.title || tagOf(p)}</b>
                    {p.text && <em>{p.text}</em>}
                    <span className="gal-ov-foot"><span><Zoom /> Click to preview full size</span><i><Arrow dir="r" /></i></span>
                  </span>
                </button>
              ))}
            </div>
            <div className="gal-more">
              <p>Showing {visible.length} of {list.length} photos</p>
              {visible.length < list.length && <button type="button" onClick={() => setShown((n) => n + data.page_size)}>Load More Photos</button>}
            </div>
          </>
        )}
      </section>

      {open !== null && list[open] && <Lightbox list={list} index={open} onClose={close} onMove={move} classLabel={classLabel} />}
    </>
  )
}
