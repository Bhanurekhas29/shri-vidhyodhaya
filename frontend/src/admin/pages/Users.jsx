import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { Avatar } from '../components/Badges.jsx'
import PasswordInput from '../components/PasswordInput.jsx'
import { PlusIcon, EditIcon, TrashIcon, ShieldIcon, CloseIcon, AlertIcon, UserIcon } from '../components/Icons.jsx'
import '../styles/modal.css'
import '../styles/forms.css'
import '../styles/users.css'

// Pages shown in the permissions table (key = permission key, note = other screens it covers)
const PAGE_ROWS = {
  enquiries: { label: 'Enquiries' },
  header: { label: 'Header', note: 'and Floating Buttons' },
  footer: { label: 'Footer', note: 'and Legal Pages' },
  home: { label: 'Home', note: 'and Thank-you Popup' },
  about: { label: 'About Us' },
  courses: { label: 'Academics' },
  gallery: { label: 'Gallery' },
  'email-settings': { label: 'Email Settings' },
  'seo-settings': { label: 'SEO Settings' },
  'brand-credit': { label: 'Brand & Credit' },
}
const EMPTY = { id: 0, username: '', email: '', password: '', permissions: [], is_active: true, role: 'admin' }

export default function Users() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [form, setForm] = useState(null) // user being added or edited
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  const [toast, setToast] = useState('')
  const [shake, setShake] = useState(false)
  const initial = useRef('') // the form as it was opened
  const [reload, setReload] = useState(0)
  const toastTimer = useRef(null)

  // Load all admins
  useEffect(() => {
    let cancelled = false
    api('/admin/users.php').then((res) => {
      if (cancelled) return
      if (res.items) setData(res)
      else setError(res.message || 'Could not load users')
    })
    return () => { cancelled = true }
  }, [reload])

  function showToast(msg) {
    setToast(msg)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  function openForm(user) {
    setFormError('')
    const start = user ? { ...user, password: '' } : { ...EMPTY }
    initial.current = JSON.stringify(start)
    setForm(start)
  }

  // Typed changes are protected: Esc and outside clicks do not close an edited form
  function tryCloseForm() {
    if (JSON.stringify(form) === initial.current) return setForm(null)
    setShake(true)
    setTimeout(() => setShake(false), 400)
  }

  // View and Edit boxes: Edit needs View, so ticking Edit also ticks View, and clearing View also clears Edit
  function setRight(key, right, on) {
    const without = form.permissions.filter((k) => k !== key && k !== `${key}:edit`)
    const had = (k) => form.permissions.includes(k)
    let view = had(key) || had(`${key}:edit`)
    let edit = had(`${key}:edit`)
    if (right === 'view') { view = on; if (!on) edit = false }
    else { edit = on; if (on) view = true }
    setForm({ ...form, permissions: [...without, ...(view ? [key] : []), ...(edit ? [`${key}:edit`] : [])] })
  }
  // Header checkboxes: set one right for every page at once
  function setAll(right, on) {
    let next = form
    for (const key of Object.keys(PAGE_ROWS)) {
      const without = next.permissions.filter((k) => k !== key && k !== `${key}:edit`)
      const view = right === 'view' ? on : on || next.permissions.includes(key)
      const edit = right === 'edit' ? on : on && next.permissions.includes(`${key}:edit`)
      next = { ...next, permissions: [...without, ...(view ? [key] : []), ...(edit ? [`${key}:edit`] : [])] }
    }
    setForm(next)
  }
  const keys = Object.keys(PAGE_ROWS)
  const allView = form ? keys.every((k) => form.permissions.includes(k)) : false
  const allEdit = form ? keys.every((k) => form.permissions.includes(`${k}:edit`)) : false

  // Username check: ask the server a moment after typing stops
  const [nameCheck, setNameCheck] = useState({ state: 'idle', message: '' }) // idle | checking | ok | bad
  useEffect(() => {
    if (!form) return
    const name = form.username.trim()
    if (name === '') { setNameCheck({ state: 'idle', message: '' }); return }
    setNameCheck({ state: 'checking', message: 'Checking...' })
    let cancelled = false
    const timer = setTimeout(async () => {
      const res = await api(`/admin/user-check.php?username=${encodeURIComponent(name)}&id=${form.id}`)
      if (cancelled) return
      if (res.available) setNameCheck({ state: 'ok', message: res.message })
      else setNameCheck({ state: 'bad', message: res.message || 'Could not check the username' })
    }, 400)
    return () => { cancelled = true; clearTimeout(timer) }
  }, [form?.username, form?.id]) // eslint-disable-line react-hooks/exhaustive-deps

  async function save(e) {
    e.preventDefault()
    setFormError('')
    if (nameCheck.state === 'bad') return setFormError(nameCheck.message)
    if (nameCheck.state === 'checking') return setFormError('Please wait, checking the username...')
    setSaving(true)
    const res = await post('/admin/user-save.php', form)
    setSaving(false)
    if (!res.success) return setFormError(res.message || 'Could not save')
    showToast(form.id ? 'User updated' : 'User added')
    setForm(null)
    setReload((n) => n + 1)
  }

  async function confirmDelete() {
    const res = await post('/admin/user-delete.php', { id: toDelete.id })
    setToDelete(null)
    if (!res.success) return showToast(res.message || 'Could not delete')
    showToast('User deleted')
    setReload((n) => n + 1)
  }

  // Escape closes the open pop-up
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (toDelete) setToDelete(null)
      else if (form) tryCloseForm()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  const isSuperForm = form?.role === 'super'

  return (
    <>
      <div className="page-head users-head">
        <div>
          <h1>Users</h1>
          <p>Add admins and choose which pages each one can use.</p>
        </div>
        <button className="btn-sm primary add-user" onClick={() => openForm(null)}><PlusIcon /> Add user</button>
      </div>

      {error ? (
        <p className="form-err"><AlertIcon /> {error}</p>
      ) : !data ? (
        <div style={{ display: 'grid', gap: 10 }}>{[0, 1, 2].map((i) => <div key={i} className="skeleton" style={{ height: 64 }} />)}</div>
      ) : (
        <div className="enq-wrap">
          <table className="users-table">
            <thead>
              <tr><th>User</th><th>Role</th><th>Access</th><th>Status</th><th className="th-act">Actions</th></tr>
            </thead>
            <tbody>
              {data.items.map((u, i) => (
                <tr key={u.id} className={u.is_active ? '' : 'off'} style={{ '--i': i }}>
                  <td className="u-user" data-label="User">
                    <div className="who"><Avatar name={u.username} /><div><b>{u.username}</b><small>{u.email}</small></div></div>
                  </td>
                  <td data-label="Role">
                    {u.role === 'super'
                      ? <span className="role-badge super"><ShieldIcon /> Super admin</span>
                      : <span className="role-badge admin">Admin</span>}
                  </td>
                  <td data-label="Access">
                    <div className="uc-chips">
                      <span className="chip-pg base">Dashboard</span>
                      {u.role === 'super'
                        ? <span className="chip-pg all">All pages + Users</span>
                        : u.permissions.length === 0
                          ? <span className="chip-pg none">No other pages</span>
                          : keys.filter((k) => u.permissions.includes(k)).map((k) => {
                            const canEdit = u.permissions.includes(`${k}:edit`)
                            return <span key={k} className={`chip-pg ${canEdit ? '' : 'view'}`}>{PAGE_ROWS[k].label} · {canEdit ? 'Edit' : 'View'}</span>
                          })}
                    </div>
                  </td>
                  <td data-label="Status">
                    <span className={`role-badge ${u.is_active ? 'on' : 'off'}`}>{u.is_active ? 'Active' : 'Switched off'}</span>
                  </td>
                  <td className="u-act" data-label="Actions">
                    <button className="btn-sm edit" onClick={() => openForm(u)}><EditIcon /> Edit</button>
                    {u.role !== 'super' && (
                      <button className="btn-sm remove" onClick={() => setToDelete(u)}><TrashIcon /> Delete</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Add / edit pop-up */}
      {form && (
        <div className="mdl-bg" onClick={tryCloseForm}>
          <div className={`mdl wide ${shake ? 'shake' : ''}`} role="dialog" aria-modal="true" aria-label={form.id ? 'Edit user' : 'Add user'} onClick={(e) => e.stopPropagation()}>
            <div className="mdl-head">
              <span className="mdl-ico"><UserIcon /></span>
              <h3>{form.id ? 'Edit user' : 'Add user'}</h3>
              <button className="icon-btn" onClick={() => setForm(null)} aria-label="Close"><CloseIcon /></button>
            </div>
            <form onSubmit={save}>
              <div className="mdl-body">
                <div className="fld">
                  <label htmlFor="u-name">Username</label>
                  <input id="u-name" className={nameCheck.state === 'bad' ? 'bad' : ''} value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} autoComplete="off" aria-describedby="u-name-msg" required />
                  <p id="u-name-msg" className={`name-check ${nameCheck.state}`} aria-live="polite">{nameCheck.message}</p>
                </div>
                <div className="fld">
                  <label htmlFor="u-email">Email</label>
                  <input id="u-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="off" required />
                </div>
                <PasswordInput
                  id="u-pass"
                  label={form.id ? 'New password (optional)' : 'Password'}
                  value={form.password}
                  onChange={(v) => setForm({ ...form, password: v })}
                  autoComplete="new-password"
                  required={!form.id}
                  placeholder={form.id ? 'Leave blank to keep the same' : '••••••••'}
                />

                {isSuperForm ? (
                  <p className="mdl-hint super-note"><ShieldIcon /> The super admin always has full access and cannot be switched off or deleted.</p>
                ) : (
                  <>
                    <div className="fld">
                      <span className="fld-label">What this user can do on each page</span>
                      <table className="perm-table">
                        <thead>
                          <tr>
                            <th>Page</th>
                            <th><label className="pt-all"><input type="checkbox" checked={allView} onChange={(e) => setAll('view', e.target.checked)} /><span className="box" /> View</label></th>
                            <th><label className="pt-all"><input type="checkbox" checked={allEdit} onChange={(e) => setAll('edit', e.target.checked)} /><span className="box" /> Edit</label></th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="locked">
                            <td>Dashboard <em>always</em></td>
                            <td><label className="pt-box"><input type="checkbox" checked disabled /><span className="box" /></label></td>
                            <td className="na">—</td>
                          </tr>
                          {keys.map((key) => (
                            <tr key={key}>
                              <td>{PAGE_ROWS[key].label}{PAGE_ROWS[key].note && <small> {PAGE_ROWS[key].note}</small>}</td>
                              <td><label className="pt-box"><input type="checkbox" checked={form.permissions.includes(key)} onChange={(e) => setRight(key, 'view', e.target.checked)} aria-label={`View ${PAGE_ROWS[key].label}`} /><span className="box" /></label></td>
                              <td><label className="pt-box"><input type="checkbox" checked={form.permissions.includes(`${key}:edit`)} onChange={(e) => setRight(key, 'edit', e.target.checked)} aria-label={`Edit ${PAGE_ROWS[key].label}`} /><span className="box" /></label></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <p className="hint">View lets the user open the page. Edit lets them also save changes (it includes View).</p>
                    </div>
                    <label className="switch-row">
                      <span>Account active<small>Switched off users cannot log in.</small></span>
                      <input type="checkbox" className="switch" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} />
                    </label>
                  </>
                )}
                {formError && <p className="form-err" role="alert"><AlertIcon /> {formError}</p>}
              </div>
              <div className="mdl-foot">
                <button type="button" className="btn-sm" onClick={() => setForm(null)}>Cancel</button>
                <button type="submit" className="btn-sm primary" disabled={saving}>{saving ? 'Saving...' : form.id ? 'Save changes' : 'Add user'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {toDelete && (
        <div className="mdl-bg" onClick={() => setToDelete(null)}>
          <div className="mdl confirm" role="alertdialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div className="mdl-body del-body">
              <span className="mdl-ico red"><AlertIcon /></span>
              <h3>Delete {toDelete.username}?</h3>
              <p>This user will lose access for good. This can’t be undone. To keep the user, switch the account off instead.</p>
            </div>
            <div className="mdl-foot">
              <button className="btn-sm" onClick={() => setToDelete(null)} autoFocus>Cancel</button>
              <button className="btn-sm remove solid" onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
