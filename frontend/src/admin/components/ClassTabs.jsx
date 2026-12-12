import '../styles/class-tabs.css'

// Class chooser at the top of every per-class Courses admin page
export default function ClassTabs({ classes, value, onChange }) {
  return (
    <div className="cls-tabs" role="tablist" aria-label="Choose a class to edit">
      <span className="cls-lbl">Editing class</span>
      {Object.entries(classes).map(([key, label]) => (
        <button type="button" role="tab" key={key} aria-selected={value === key} className={value === key ? 'on' : ''} onClick={() => onChange(key)}>{label}</button>
      ))}
    </div>
  )
}
