import { useEffect, useRef, useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { api, post } from '../../services/api.js'
import CoursesHero from './CoursesHero.jsx'
import CoursesCurriculum from './CoursesCurriculum.jsx'
import CoursesLiteracy from './CoursesLiteracy.jsx'
import CoursesMath from './CoursesMath.jsx'
import CoursesExplore from './CoursesExplore.jsx'
import CoursesCreate from './CoursesCreate.jsx'
import CoursesSpeak from './CoursesSpeak.jsx'
import CoursesAchievements from './CoursesAchievements.jsx'
import CoursesMilestones from './CoursesMilestones.jsx'
import CoursesAdmission from './CoursesAdmission.jsx'
import CoursesFaq from './CoursesFaq.jsx'
import '../styles/forms.css'
import '../styles/settings.css'
import '../styles/header-settings.css'
import '../styles/home-hero.css'
import '../styles/home-advantages.css'
import '../styles/footer-settings.css'
import '../styles/courses-class.css'

const CLASSES = { prekg: 'Pre-KG', lkg: 'LKG', ukg: 'UKG', grade: 'Grade 1–5' }
const AGES = { prekg: 'Ages 2.5 – 3.5 years', lkg: 'Ages 3.5 – 4.5 years', ukg: 'Ages 4.5 – 5.5 years', grade: 'Primary school, Grades 1 to 5' }

// Sections in the same order as the live Courses page
const SECTIONS = [
  { key: 'hero', label: 'Class hero', Editor: CoursesHero },
  { key: 'curriculum', label: 'Core curriculum', Editor: CoursesCurriculum },
  { key: 'literacy', label: 'Language and literacy', Editor: CoursesLiteracy },
  { key: 'math', label: 'Numeracy and logic', Editor: CoursesMath },
  { key: 'explore', label: 'Play, explore, discover', Editor: CoursesExplore },
  { key: 'create', label: 'Little hands, wonderful creations', Editor: CoursesCreate },
  { key: 'speak', label: 'Speaking and confidence', Editor: CoursesSpeak },
  { key: 'achievements', label: 'Achievements', Editor: CoursesAchievements },
  { key: 'milestones', label: 'Milestones', Editor: CoursesMilestones },
  { key: 'faq', label: 'Frequently asked questions', Editor: CoursesFaq },
  { key: 'admission', label: 'Admissions banner', Editor: CoursesAdmission },
]

const thumbOf = (d) => d?.photo?.url || d?.cards?.find((c) => c.photo?.url)?.photo?.url || d?.images?.[0]?.url || ''

// One class of the Courses page: its sections in website order, each opens to its form
export default function CoursesClass() {
  const { cls } = useParams()
  if (!CLASSES[cls]) return <Navigate to="/admin/courses/class/prekg" replace />
  return <ClassPage key={cls} cls={cls} />
}

function ClassPage({ cls }) {
  const [pub, setPub] = useState(null)
  const [hidden, setHidden] = useState([])
  const [live, setLive] = useState({})
  const [open, setOpen] = useState('hero')
  const [ver, setVer] = useState({})
  const [copy, setCopy] = useState({})
  const [msg, setMsg] = useState('')
  const msgTimer = useRef(null)

  const load = () => api('/public/courses.php').then((r) => { if (r.hero) { setPub(r); setHidden(r.hidden?.[cls] || []) } })
  useEffect(() => { load() }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (!pub) return <div className="skeleton" style={{ height: 380 }} />

  const flash = (t) => { setMsg(t); clearTimeout(msgTimer.current); msgTimer.current = setTimeout(() => setMsg(''), 3000) }
  const dataOf = (key) => live[key] ?? pub[key]?.classes[cls]
  const used = (key) => !!dataOf(key)?.heading

  async function toggle(key) {
    const nowHidden = !hidden.includes(key)
    setHidden(nowHidden ? [...hidden, key] : hidden.filter((k) => k !== key))
    const res = await post('/admin/courses-visibility.php', { class: cls, section: key, hidden: nowHidden })
    if (!res.success) { setHidden(hidden); flash(res.message || 'Could not change this') }
  }

  async function doCopy(key) {
    const from = copy[key]?.from
    const res = await post('/admin/courses-copy.php', { section: key, from, to: cls })
    if (!res.success) return flash(res.message || 'Could not copy')
    setCopy((c) => ({ ...c, [key]: null }))
    setLive((l) => { const n = { ...l }; delete n[key]; return n })
    setVer((v) => ({ ...v, [key]: (v[key] || 0) + 1 }))
    await load()
    flash(`${CLASSES[from]} copied into ${CLASSES[cls]}`)
  }

  return (
    <>
      <div className="page-head">
        <h1>Academics · {CLASSES[cls]}</h1>
        <p>{AGES[cls]}. The sections are in the same order as the website page. Click a card to edit it; each class is saved on its own.</p>
        <a className="cc-view" href={`/courses?class=${cls}`} target="_blank" rel="noreferrer">View {CLASSES[cls]} on the site ↗</a>
      </div>

      <div className="cc-list">
        {SECTIONS.map((s, i) => {
          const d = dataOf(s.key)
          const isUsed = used(s.key)
          const isOpen = open === s.key
          const off = hidden.includes(s.key)
          const others = Object.keys(CLASSES).filter((k) => k !== cls && pub[s.key]?.classes[k]?.heading)
          const Editor = s.Editor
          const cp = copy[s.key]

          if (!isUsed && !isOpen) {
            return (
              <div className="cc-add" key={s.key}>
                <span className="cc-num">{i + 1}</span>
                <span className="cc-addt">{s.label} <small>· not used for {CLASSES[cls]}</small></span>
                <button type="button" className="btn-sm" onClick={() => setOpen(s.key)}>Add section</button>
              </div>
            )
          }
          return (
            <section className={`cc-card ${isOpen ? 'open' : ''}`} key={s.key}>
              <div className="cc-hd" onClick={() => setOpen(isOpen ? '' : s.key)} role="button" tabIndex={0} aria-expanded={isOpen} onKeyDown={(e) => { if (e.key === 'Enter') setOpen(isOpen ? '' : s.key) }}>
                <span className="cc-num">{i + 1}</span>
                <span className="cc-th" style={thumbOf(d) ? { backgroundImage: `url(${thumbOf(d)})` } : undefined} />
                <span className="cc-ti"><b>{s.label}</b><small>{d?.heading ? d.heading.replace(/[*~]/g, '') : 'Not filled in yet'}</small></span>
                {isUsed && <span className={`cc-bd ${off ? 'off' : 'ok'}`}>{off ? 'Hidden' : 'Shown'}</span>}
                {isUsed && (
                  <label className="cc-sw" onClick={(e) => e.stopPropagation()} title={`Show on ${CLASSES[cls]} only`}>
                    <input type="checkbox" className="switch" checked={!off} onChange={() => toggle(s.key)} aria-label={`Show ${s.label} on ${CLASSES[cls]}`} />
                  </label>
                )}
              </div>
              {isOpen && (
                <div className="cc-body">
                  {others.length > 0 && (
                    <div className="cc-copy">
                      {!cp ? (
                        <button type="button" className="btn-sm" onClick={() => setCopy({ ...copy, [s.key]: { from: others[0], sure: false } })}>Copy from another class</button>
                      ) : (
                        <>
                          <select value={cp.from} onChange={(e) => setCopy({ ...copy, [s.key]: { from: e.target.value, sure: false } })} aria-label="Copy from class">
                            {others.map((k) => <option key={k} value={k}>{CLASSES[k]}</option>)}
                          </select>
                          {!cp.sure ? (
                            <button type="button" className="btn-sm" onClick={() => setCopy({ ...copy, [s.key]: { ...cp, sure: true } })}>Copy</button>
                          ) : (
                            <>
                              <span>Replace this section with {CLASSES[cp.from]}'s?</span>
                              <button type="button" className="btn-sm save" onClick={() => doCopy(s.key)}>Yes, copy</button>
                            </>
                          )}
                          <button type="button" className="btn-sm" onClick={() => setCopy({ ...copy, [s.key]: null })}>Cancel</button>
                        </>
                      )}
                    </div>
                  )}
                  <Editor key={`${cls}-${s.key}-${ver[s.key] || 0}`} fixedClass={cls} onDraft={(c) => setLive((l) => ({ ...l, [s.key]: c }))} />
                </div>
              )}
            </section>
          )
        })}
      </div>
      {msg && <div className="toast" role="status">{msg}</div>}
    </>
  )
}
