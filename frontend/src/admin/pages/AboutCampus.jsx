import { useEffect, useRef, useState } from 'react'
import { api, post } from '../../services/api.js'
import { InfoIcon, HomeIcon, BookIcon, AlertIcon } from '../components/Icons.jsx'
import SectionHead from '../components/SectionHead.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'

export default function AboutCampus() {
  const [f, setF] = useState(null)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [toast, setToast] = useState('')
  const toastTimer = useRef(null)

  useEffect(() => {
    let cancelled = false
    api('/admin/about-campus.php').then((r) => { if (!cancelled && r.campus) setF(r.campus) })
    return () => { cancelled = true }
  }, [])

  if (!f) return <div className="skeleton" style={{ height: 380 }} />

  const set = (key) => (e) => setF({ ...f, [key]: e.target.value })

  async function save(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    const res = await post('/admin/about-campus.php', f)
    setSaving(false)
    if (!res.success) return setError(res.message || 'Could not save')
    setToast('Campus Location saved')
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2500)
  }

  return (
    <>
      <div className="page-head">
        <h1>About Us · Campus Location</h1>
        <p>Address, visiting hours and a Google Map so families can find the school.</p>
      </div>

      <form className="set-stack" onSubmit={save} noValidate>
        <section className="set-card" style={{ '--i': 0 }}>
          <SectionHead icon={InfoIcon} color="orange" title="Show this section" sub="Switch it off to hide the section from the About Us page." />
          <label className="switch-row">
            <span>Show on the About Us page<small>{f.enabled ? 'Visitors can see it now.' : 'Hidden from visitors.'}</small></span>
            <input type="checkbox" className="switch" checked={f.enabled} onChange={(e) => setF({ ...f, enabled: e.target.checked })} />
          </label>
        </section>

        <section className="set-card" style={{ '--i': 1 }}>
          <SectionHead icon={HomeIcon} color="pink" title="Heading" sub="The pill, the big heading and a short paragraph. Put *stars* around the coloured words." />
          <div className="fld">
            <label htmlFor="ac-l">Label <span className="opt">(small pill)</span></label>
            <input id="ac-l" value={f.label} onChange={set('label')} maxLength={40} />
          </div>
          <div className="fld">
            <label htmlFor="ac-h">Heading</label>
            <input id="ac-h" value={f.heading} onChange={set('heading')} maxLength={80} />
          </div>
          <div className="fld">
            <label htmlFor="ac-t">Short text</label>
            <textarea id="ac-t" rows={2} value={f.text} onChange={set('text')} maxLength={260} />
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={BookIcon} color="purple" title="Details" sub="Three info cards beside the map." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="ac-at">Address title</label>
              <input id="ac-at" value={f.addr_title} onChange={set('addr_title')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ac-a">Address</label>
              <input id="ac-a" value={f.address} onChange={set('address')} maxLength={200} />
            </div>
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ac-ht">Hours title</label>
              <input id="ac-ht" value={f.hours_title} onChange={set('hours_title')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ac-hh">Hours</label>
              <input id="ac-hh" value={f.hours} onChange={set('hours')} maxLength={120} />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="ac-hn">Hours note <span className="opt">(small line under hours)</span></label>
            <input id="ac-hn" value={f.hours_note} onChange={set('hours_note')} maxLength={120} />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ac-lt">Landmark title</label>
              <input id="ac-lt" value={f.land_title} onChange={set('land_title')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ac-ll">Landmark</label>
              <input id="ac-ll" value={f.landmark} onChange={set('landmark')} maxLength={120} />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 2 }}>
          <SectionHead icon={HomeIcon} color="pink" title="School card" sub="The name and tagline at the top of the details card." />
          <div className="row2">
            <div className="fld">
              <label htmlFor="ac-bn">School name</label>
              <input id="ac-bn" value={f.brand_name} onChange={set('brand_name')} maxLength={40} />
            </div>
            <div className="fld">
              <label htmlFor="ac-bg">Tagline</label>
              <input id="ac-bg" value={f.brand_tag} onChange={set('brand_tag')} maxLength={40} />
            </div>
          </div>
        </section>

        <section className="set-card" style={{ '--i': 3 }}>
          <SectionHead icon={InfoIcon} color="green" title="Map" sub="The map shows the place below. The button opens the Google Maps link." />
          <div className="fld">
            <label htmlFor="ac-me">Map pin <span className="opt">(Google Maps embed code)</span></label>
            <textarea id="ac-me" rows={3} value={f.map_embed} onChange={set('map_embed')} placeholder='Google Maps > find the school > Share > Embed a map > Copy HTML, then paste it here' />
            <small className="hint">This puts the pin exactly on the school. Leave empty to search by the place name below.</small>
          </div>
          <div className="fld">
            <label htmlFor="ac-mq">Place name <span className="opt">(used only if no map pin code above)</span></label>
            <input id="ac-mq" value={f.map_query} onChange={set('map_query')} maxLength={200} placeholder="School name, street, town" />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ac-mct">Map card title</label>
              <input id="ac-mct" value={f.map_card_title} onChange={set('map_card_title')} maxLength={60} />
            </div>
            <div className="fld">
              <label htmlFor="ac-mcx">Map card text</label>
              <input id="ac-mcx" value={f.map_card_text} onChange={set('map_card_text')} maxLength={100} />
            </div>
          </div>
          <div className="fld">
            <label htmlFor="ac-mt">Map description <span className="opt">(read aloud by screen readers)</span></label>
            <input id="ac-mt" value={f.map_title || ''} onChange={set('map_title')} maxLength={200} placeholder="Map showing the location of the school" />
          </div>
          <div className="row2">
            <div className="fld">
              <label htmlFor="ac-bt">Button text</label>
              <input id="ac-bt" value={f.btn_text} onChange={set('btn_text')} maxLength={30} />
            </div>
            <div className="fld">
              <label htmlFor="ac-mu">Google Maps link <span className="opt">(https://…)</span></label>
              <input id="ac-mu" value={f.map_url} onChange={set('map_url')} placeholder="https://maps.app.goo.gl/..." />
            </div>
          </div>
          {error && <p className="form-err" role="alert"><AlertIcon /> {error}</p>}
          <div className="save-bar">
            <button type="submit" className="btn-sm save" disabled={saving}><HomeIcon /> {saving ? 'Saving...' : 'Save Campus Location'}</button>
          </div>
        </section>
      </form>

      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  )
}
