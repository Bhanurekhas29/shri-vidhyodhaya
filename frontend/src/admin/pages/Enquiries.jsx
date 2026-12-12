import { useEffect, useRef, useState } from 'react'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import { api, post, download } from '../../services/api.js'
import { timeAgo, fullDate } from '../utils/format.js'
import { Avatar, TypeBadge, StatusBadge } from '../components/Badges.jsx'
import { InboxIcon, EyeIcon, ArchiveIcon, RestoreIcon, CloseIcon, MailIcon, PhoneIcon, UsersIcon, CapIcon, CalendarIcon, DownloadIcon, ChevronLeftIcon, ChevronRightIcon } from '../components/Icons.jsx'
import '../styles/enquiries.css'

const STATUS_TABS = [
  { key: '', label: 'All', count: 'all' },
  { key: 'new', label: 'New', count: 'new' },
  { key: 'read', label: 'Read', count: 'read' },
  { key: 'archived', label: 'Archived', count: 'archived' },
]

export default function Enquiries() {
  const { setNewCount } = useOutletContext()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || ''
  const status = params.get('status') || ''
  const type = params.get('type') || ''
  const page = params.get('page') || '1'

  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [toArchive, setToArchive] = useState(null)
  const [toast, setToast] = useState('')
  const [exporting, setExporting] = useState(false)
  const [reload, setReload] = useState(0) // change it to load the list again
  const toastTimer = useRef(null)

  // Load the list (old answers are ignored if the filters changed meanwhile)
  useEffect(() => {
    let cancelled = false
    const qs = new URLSearchParams({ q, status, type, page }).toString()
    api(`/admin/enquiries.php?${qs}`).then((res) => {
      if (cancelled) return
      if (res.items) {
        setData(res)
        setNewCount(res.counts.new)
      }
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [q, status, type, page, reload, setNewCount])

  // Change one filter and go back to page 1
  function setParam(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    if (key !== 'page') next.delete('page')
    setLoading(true)
    setParams(next)
  }

  function showToast(msg) {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  // Change status and update the screen without reloading
  async function updateStatus(item, newStatus) {
    if (item.status === newStatus) return
    const res = await post('/admin/enquiry-status.php', { id: item.id, status: newStatus })
    if (!res.success) return showToast(res.message || 'Could not update')

    const counts = { ...data.counts, [item.status]: data.counts[item.status] - 1, [newStatus]: data.counts[newStatus] + 1 }
    setData({ ...data, counts, items: data.items.map((i) => (i.id === item.id ? { ...i, status: newStatus } : i)) })
    setNewCount(counts.new)
    setSelected((s) => (s && s.id === item.id ? { ...s, status: newStatus } : s))
  }

  // Open details; a new enquiry becomes "read"
  function openItem(item) {
    setSelected(item)
    if (item.status === 'new') updateStatus(item, 'read')
  }

  // Download the current list (with the same search and filters) as Excel
  async function exportExcel() {
    setExporting(true)
    const qs = new URLSearchParams({ q, status, type }).toString()
    const res = await download(`/admin/enquiries-export.php?${qs}`, 'Enquiries.xlsx')
    setExporting(false)
    if (res.success) showToast('Excel file downloaded')
    else if (res.message) showToast(res.message)
  }

  // Archive hides the enquiry (kept in the database); restore brings it back
  async function archive(item, restore = false) {
    const res = await post('/admin/enquiry-archive.php', { id: item.id, restore })
    setToArchive(null)
    if (!res.success) return showToast(res.message || 'Could not update')
    setSelected(null)
    showToast(restore ? 'Enquiry restored' : 'Enquiry archived')
    setReload((n) => n + 1)
  }

  // Escape closes the panel or dialog
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (toArchive) setToArchive(null)
      else setSelected(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [toArchive])

  const filtered = q || type || (status && status !== 'archived')
  const inArchive = status === 'archived'
  const items = data?.items || []
  const from = data && data.total ? (data.page - 1) * data.perPage + 1 : 0
  const to = data ? from + items.length - (data.total ? 1 : 0) : 0

  return (
    <>
      <div className="page-head">
        <h1>Enquiries</h1>
        <p>Messages from the Contact and Admission forms.</p>
      </div>

      <div className="enq-bar">
        <div className="tabs" role="tablist">
          {STATUS_TABS.map((t) => (
            <button key={t.key} role="tab" aria-selected={status === t.key} className={`tab ${status === t.key ? 'on' : ''}`} onClick={() => setParam('status', t.key)}>
              {t.label} {data && <em>{data.counts[t.count]}</em>}
            </button>
          ))}
        </div>
        <select className="select" value={type} onChange={(e) => setParam('type', e.target.value)} aria-label="Filter by type">
          <option value="">All types</option>
          <option value="admission">Admission</option>
          <option value="contact">Contact</option>
        </select>
        <button className="btn-sm export" onClick={exportExcel} disabled={exporting || !data || data.total === 0}>
          {exporting ? <span className="spinner small" /> : <DownloadIcon />}
          {exporting ? 'Preparing...' : 'Export Excel'}
        </button>
        {q && (
          <span className="chip">
            Results for “{q}”
            <button onClick={() => setParam('q', '')} aria-label="Clear search"><CloseIcon /></button>
          </span>
        )}
      </div>

      <div className="enq-wrap">
        {loading && !data ? (
          <div style={{ padding: 16, display: 'grid', gap: 10 }}>
            {[0, 1, 2, 3, 4].map((i) => <div key={i} className="skeleton" style={{ height: 56 }} />)}
          </div>
        ) : items.length === 0 ? (
          <div className="empty">
            <InboxIcon />
            {filtered ? (
              <>
                <h3>No enquiries found</h3>
                <p>Try a different search or filter.</p>
                <button className="btn-sm" onClick={() => setParams({})}>Clear filters</button>
              </>
            ) : inArchive ? (
              <>
                <h3>Nothing archived</h3>
                <p>Archived enquiries are kept here and can be restored any time.</p>
              </>
            ) : (
              <>
                <h3>No enquiries yet</h3>
                <p>Messages from your Contact and Admission forms will appear here.</p>
              </>
            )}
          </div>
        ) : (
          <>
            <table className="enq-table" style={{ opacity: loading ? 0.6 : 1, transition: 'opacity 0.2s' }}>
              <thead>
                <tr><th>Name</th><th>Message</th><th>Received</th><th>Status</th><th className="th-act">Actions</th></tr>
              </thead>
              <tbody>
                {items.map((it, i) => (
                  <tr key={it.id} className={it.status === 'new' ? 'unread' : ''} style={{ '--i': i }} tabIndex={0} onClick={() => openItem(it)} onKeyDown={(e) => e.key === 'Enter' && openItem(it)}>
                    <td className="c-name">
                      <div className="who"><Avatar name={it.name} /><div><b>{it.name}</b><small>{it.email || it.phone}</small></div></div>
                    </td>
                    <td className="c-msg"><TypeBadge type={it.type} /><span className="msg-text">{it.message || (it.class_name ? `${it.class_name}${it.child_age ? ` · ${it.child_age}` : ''}` : 'No notes added')}</span></td>
                    <td className="c-date">{timeAgo(it.created_at)}</td>
                    <td className="c-status"><StatusBadge status={it.status} /></td>
                    <td className="c-act">
                      <button className="row-btn view" title="View" aria-label={`View ${it.name}`} onClick={(e) => { e.stopPropagation(); openItem(it) }}><EyeIcon /></button>
                      {inArchive ? (
                        <button className="row-btn restore" aria-label={`Restore ${it.name}`} title="Restore" onClick={(e) => { e.stopPropagation(); archive(it, true) }}><RestoreIcon /></button>
                      ) : (
                        <button className="row-btn arch" aria-label={`Archive ${it.name}`} title="Archive" onClick={(e) => { e.stopPropagation(); setToArchive(it) }}><ArchiveIcon /></button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="enq-foot">
              <span>Showing {from}–{to} of {data.total}</span>
              <div className="pager">
                <button disabled={data.page <= 1} onClick={() => setParam('page', String(data.page - 1))} aria-label="Previous page"><ChevronLeftIcon /></button>
                <span>Page {data.page} of {data.pages}</span>
                <button disabled={data.page >= data.pages} onClick={() => setParam('page', String(data.page + 1))} aria-label="Next page"><ChevronRightIcon /></button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Details panel */}
      {selected && (
        <>
          <div className="drawer-bg" onClick={() => setSelected(null)} />
          <aside className="drawer" role="dialog" aria-modal="true" aria-label={`Enquiry from ${selected.name}`}>
            <div className="drawer-head">
              <h2>Enquiry details</h2>
              <button className="icon-btn" onClick={() => setSelected(null)} aria-label="Close" autoFocus><CloseIcon /></button>
            </div>
            <div className="drawer-body">
              <div className="d-top">
                <Avatar name={selected.name} />
                <div>
                  <b style={{ fontFamily: 'var(--font-heading)', color: 'var(--navy)', fontSize: '1.1rem' }}>{selected.name}</b>
                  <div className="d-badges"><TypeBadge type={selected.type} /><StatusBadge status={selected.status} /></div>
                </div>
              </div>

              <div className="d-info">
                {selected.email && <div><MailIcon /><span><a href={`mailto:${selected.email}`}>{selected.email}</a></span></div>}
                {selected.phone && <div><PhoneIcon /><span><a href={`tel:${selected.phone}`}>{selected.phone}</a></span></div>}
                {selected.class_name && <div><CapIcon /><span>{selected.type === 'admission' ? 'Programme' : 'Class'}: {selected.class_name}</span></div>}
                {selected.child_name && <div><UsersIcon /><span>Child’s name: {selected.child_name}</span></div>}
                {selected.child_age && <div><UsersIcon /><span>Child’s age: {selected.child_age}</span></div>}
                <div><CalendarIcon /><span>{fullDate(selected.created_at)}</span></div>
                {selected.archived_at && <div><ArchiveIcon /><span>Archived by {selected.archived_by} on {fullDate(selected.archived_at)}</span></div>}
              </div>

              <div>
                <span className="d-label">Message</span>
                <div className="d-msg">{selected.message || 'No notes added'}</div>
              </div>

              <div>
                <span className="d-label">Status</span>
                <div className="seg">
                  {['new', 'read'].map((s) => (
                    <button key={s} className={selected.status === s ? 'on' : ''} onClick={() => updateStatus(selected, s)}>{s[0].toUpperCase() + s.slice(1)}</button>
                  ))}
                </div>
              </div>
            </div>
            <div className="drawer-foot">
              {selected.email && (
                <a className="btn-sm primary" href={`mailto:${selected.email}?subject=${encodeURIComponent('Re: your enquiry')}`}><MailIcon /> Reply by email</a>
              )}
              {selected.phone && <a className="btn-sm" href={`tel:${selected.phone}`}><PhoneIcon /> Call</a>}
              {selected.archived_at ? (
                <button className="btn-sm restore" onClick={() => archive(selected, true)}><RestoreIcon /> Restore</button>
              ) : (
                <button className="btn-sm archive" onClick={() => setToArchive(selected)}><ArchiveIcon /> Archive</button>
              )}
            </div>
          </aside>
        </>
      )}

      {/* Archive confirm */}
      {toArchive && (
        <div className="modal-bg" onClick={() => setToArchive(null)}>
          <div className="modal" role="alertdialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div className="ico arch"><ArchiveIcon /></div>
            <h3>Archive this enquiry?</h3>
            <p>The enquiry from {toArchive.name} moves to the Archived tab. You can restore it any time.</p>
            <div className="acts">
              <button className="btn-sm" onClick={() => setToArchive(null)} autoFocus>Cancel</button>
              <button className="btn-sm primary" onClick={() => archive(toArchive)}>Archive</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
