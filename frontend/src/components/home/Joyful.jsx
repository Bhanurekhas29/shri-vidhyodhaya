import { ArrowRightIcon } from '../../admin/components/Icons.jsx'
import SiteLink from '../site/SiteLink.jsx'
import Reveal from './Reveal.jsx'
import './joyful.css'

// *words* between stars are pink
function Heading({ text }) {
  return text.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))
}

// Leaves and flowers placed around a circle (drawn once, not random)
const LEAVES = Array.from({ length: 28 }, (_, i) => i)
const FLOWERS = [[0, '#e8307a'], [72, '#f5a623'], [150, '#3a8fe0'], [215, '#f5a623'], [290, '#3a8fe0']]
const at = (deg, r) => [200 + r * Math.sin((deg * Math.PI) / 180), 200 - r * Math.cos((deg * Math.PI) / 180)]

function Wreath() {
  return (
    <svg className="jy-wreath" viewBox="0 0 400 400" aria-hidden="true">
      <g className="jy-spin">
        <circle cx="200" cy="200" r="180" fill="none" stroke="#bfe8dc" strokeWidth="5" strokeDasharray="7 7" />
        <circle cx="200" cy="200" r="190" fill="none" stroke="#6fb36a" strokeWidth="3" />
        {LEAVES.map((i) => {
          const [x, y] = at(i * (360 / 28), 190)
          return <ellipse key={i} cx={x} cy={y} rx="3.500" ry="7" fill="#58a650" transform={`rotate(${i * (360 / 28) + (i % 2 ? 40 : -40)} ${x} ${y})`} />
        })}
        {FLOWERS.map(([d, c]) => {
          const [x, y] = at(d, 190)
          return <g key={d}><circle cx={x} cy={y} r="8" fill="#fff" stroke={c} strokeWidth="4" /></g>
        })}
      </g>
    </svg>
  )
}

function Scene() {
  return (
    // Drawn from the Figma design (coordinates are the Figma frame's). The pinwheel spins around (245, 185)
    <svg className="jy-scene" viewBox="30 90 440 330" aria-hidden="true">
      <circle className="jy-sun" cx="366" cy="132" r="38" fill="#fce99a" />
      <circle cx="366" cy="132" r="21" fill="#ffc23d" />
      <ellipse cx="152" cy="345" rx="115" ry="52" fill="#9fe3d2" />
      <ellipse cx="330" cy="342" rx="132" ry="52" fill="#c6dfda" />
      {/* Left tree and fence */}
      <rect x="113" y="266" width="10" height="34" fill="#7a5d2e" />
      <circle cx="135" cy="225" r="23" fill="#86dbc8" /><circle cx="118" cy="238" r="32" fill="#6aab4d" /><circle cx="102" cy="228" r="20" fill="#68a74a" />
      <g fill="#fff" stroke="#c9b9a6" strokeWidth="1.500"><rect x="70" y="301" width="9" height="26" rx="1.500" /><rect x="83" y="301" width="9" height="26" rx="1.500" /><rect x="97" y="301" width="9" height="26" rx="1.500" /><rect x="110" y="301" width="9" height="26" rx="1.500" /></g>
      {/* Right tree */}
      <rect x="353" y="268" width="10" height="36" fill="#4a6f5c" />
      <circle cx="358" cy="245" r="28" fill="#3d6e68" /><circle cx="372" cy="234" r="21" fill="#66a64e" />
      {/* Tower: tall and narrow, pointing up to the pinwheel */}
      <path d="M240 186h10l29 138H213z" fill="#fff7ea" stroke="#dbc0ae" strokeWidth="1.500" />
      <path d="M246 302Q262 340 284 378" fill="none" stroke="#f8dfb8" strokeWidth="15" strokeLinecap="round" />
      <rect x="237" y="279" width="17" height="25" rx="8.500" fill="#7b3b17" />
      <circle cx="230" cy="332" r="4.500" fill="#3a8ee0" /><circle cx="213" cy="341" r="4" fill="#e8407a" /><circle cx="301" cy="339" r="4.500" fill="#e8407a" /><circle cx="314" cy="351" r="4" fill="#ffc23d" />
      {/* Pinwheel: two thin arms with four blades, slightly tilted like the design */}
      <path d="M231 186a14 14 0 0 1 28 0z" fill="#e0894a" stroke="#a85a25" strokeWidth="1.500" />
      <g transform="rotate(-4 245 185)">
        <g className="jy-sails" style={{ transformOrigin: '245px 185px' }}>
          <path d="M245 115V255M175 185H315" stroke="#7a3d1c" strokeWidth="3.500" strokeLinecap="round" />
          <g fill="#fcdcb0" stroke="#7a3d1c" strokeWidth="1.500">
            <rect x="247" y="119" width="14" height="50" rx="1.500" />
            <rect x="262" y="182" width="50" height="14" rx="1.500" />
            <rect x="229" y="200" width="14" height="50" rx="1.500" />
            <rect x="179" y="173" width="50" height="14" rx="1.500" />
          </g>
        </g>
      </g>
      <circle cx="245" cy="185" r="5.500" fill="#5a2b10" />
    </svg>
  )
}

// Home "Joyful Beginnings": closing section with a round photo and a little drawing
export default function Joyful({ data }) {
  return (
    <Reveal as="section" className="jy" aria-label="Joyful beginnings">
      <span className="jy-cloud c1" aria-hidden="true" />
      <span className="jy-cloud c2" aria-hidden="true" />

      <div className={`jy-in ${data.show_scene ? '' : 'two'}`}>
        <div className="jy-copy">
          {data.label && <p className="jy-label"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 15h3l4 2h5a2 2 0 0 0 0-4h-3M6 21H3v-6M10 17l7-1 4-3M14 4.500a2.200 2.200 0 0 1 3.500-.5 2.200 2.200 0 0 1 .5 3L14 11 10.500 7a2.200 2.200 0 0 1 3.500-2.500z" /></svg> {data.label}</p>}
          <h2><Heading text={data.heading} /></h2>
          {data.text && <p className="jy-text">{data.text}</p>}
          {data.btn_text && data.btn_url && <SiteLink url={data.btn_url} className="jy-btn">{data.btn_text} <ArrowRightIcon /></SiteLink>}
        </div>

        <div className="jy-photo">
          <Wreath />
          {data.photo && <img src={data.photo.url} alt={data.photo_alt || ""} loading="lazy" />}
        </div>

        {data.show_scene && <Scene />}
      </div>
    </Reveal>
  )
}
