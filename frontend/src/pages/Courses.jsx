import { useSearchParams } from 'react-router-dom'
import { useCourses } from '../services/courses.js'
import { useHome } from '../services/home.js'
import Switcher from '../components/courses/Switcher.jsx'
import ClassHero from '../components/courses/ClassHero.jsx'
import Curriculum from '../components/courses/Curriculum.jsx'
import Literacy from '../components/courses/Literacy.jsx'
import Achievements from '../components/courses/Achievements.jsx'
import Explore from '../components/courses/Explore.jsx'
import Create from '../components/courses/Create.jsx'
import Milestones from '../components/courses/Milestones.jsx'
import Faq from '../components/home/Faq.jsx'
import Admission from '../components/home/Admission.jsx'
import Joyful from '../components/home/Joyful.jsx'
import '../components/about/photoZoom.css'

// Courses page: the chosen class (?class=lkg) decides what every section shows
export default function Courses() {
  const courses = useCourses()
  // Joyful Beginnings is the Home section, edited from the Home admin
  const home = useHome()
  const [params, setParams] = useSearchParams()

  const tabs = courses?.switcher.tabs.filter((t) => t.enabled) || []
  const wanted = params.get('class')
  const cls = (tabs.find((t) => t.key === wanted) || tabs.find((t) => t.key === 'lkg') || tabs[0])?.key

  const off = (key) => !!courses?.hidden?.[cls]?.includes(key)

  return (
    <main>
      {courses?.switcher.enabled && (
        <Switcher data={courses.switcher} active={cls} onPick={(key) => setParams({ class: key }, { replace: true, preventScrollReset: true })} />
      )}
      {courses?.hero.enabled && cls && !off('hero') && <ClassHero key={`hero-${cls}`} data={courses.hero.classes[cls]} />}
      {courses?.curriculum.enabled && cls && !off('curriculum') && <Curriculum key={`cur-${cls}`} data={courses.curriculum.classes[cls]} />}
      {courses?.literacy.enabled && cls && !off('literacy') && <Literacy key={`lit-${cls}`} data={courses.literacy.classes[cls]} />}
      {courses?.math?.enabled && cls && !off('math') && <Literacy key={`math-${cls}`} data={courses.math.classes[cls]} flip />}
      {courses?.explore?.enabled && cls && !off('explore') && <Explore key={`exp-${cls}`} data={courses.explore.classes[cls]} />}
      {courses?.create?.enabled && cls && !off('create') && <Create key={`cre-${cls}`} data={courses.create.classes[cls]} />}
      {courses?.speak?.enabled && cls && !off('speak') && <Literacy key={`spk-${cls}`} data={courses.speak.classes[cls]} stack />}
      {courses?.achievements.enabled && cls && !off('achievements') && <Achievements key={`ach-${cls}`} data={courses.achievements.classes[cls]} />}
      {courses?.milestones.enabled && cls && !off('milestones') && <Milestones key={`mil-${cls}`} data={courses.milestones.classes[cls]} />}
      {courses?.faq?.enabled && cls && !off('faq') && courses.faq.classes[cls]?.items?.length > 0 && <Faq key={`faq-${cls}`} data={courses.faq.classes[cls]} tone="navy" />}
      {courses?.admission.enabled && cls && !off('admission') && (
        <Admission key={`adm-${cls}`} data={courses.admission.classes[cls]} contact={{ phone: courses.admission.classes[cls].hotline }} />
      )}
      {home?.joyful.enabled && <Joyful data={home.joyful} />}
    </main>
  )
}
