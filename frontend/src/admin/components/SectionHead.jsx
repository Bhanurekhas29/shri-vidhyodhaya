// Card heading: coloured icon badge, title and a short line under it
export default function SectionHead({ icon: Icon, color, title, sub }) {
  return (
    <div className="hs-head">
      <span className={`hs-chip ${color}`}><Icon /></span>
      <div><h2>{title}</h2><p>{sub}</p></div>
    </div>
  )
}
