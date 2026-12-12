import Reveal from '../home/Reveal.jsx'
import './switcher.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

const StarIcon = () => <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.500l2.900 6 6.600.9-4.800 4.600 1.200 6.500L12 17.300l-5.900 3.200 1.200-6.500L2.500 9.400l6.600-.9z" /></svg>

// Link labels for screen readers and search engines
const LABELS = { prekg: 'Pre-KG programme', lkg: 'LKG class', ukg: 'UKG class', grade: 'Grades 1 to 5 primary classes' }

// Courses "programme switcher": heading and one tab per class
export default function Switcher({ data, active, onPick }) {
  const tabs = data.tabs.filter((t) => t.enabled)

  return (
    <Reveal as="section" className="csw" aria-label="Academic programmes">
      <header className="csw-head">
        {data.label && <p className="csw-pill"><StarIcon /> {data.label}</p>}
        <p className="csw-title"><Heading text={data.heading} /></p>
        {data.text && <p className="csw-text">{data.text}</p>}
      </header>

      <nav className="csw-tabs" aria-label="Choose a class">
        {tabs.map((t) => (
          <a
            key={t.key}
            href={`/courses?class=${t.key}`}
            aria-current={t.key === active ? 'page' : undefined}
            aria-label={LABELS[t.key]}
            className={t.key === active ? 'on' : ''}
            onClick={(e) => { e.preventDefault(); onPick(t.key) }}
          >
            {t.label}
          </a>
        ))}
      </nav>
    </Reveal>
  )
}
