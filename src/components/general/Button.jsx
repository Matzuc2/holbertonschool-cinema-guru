import './general.css'

export default function Button({ label, className = '', onClick, icon }) {
  return (
    <button className={`btn ${className}`} onClick={onClick}>
      {icon}
      {label}
    </button>
  )
}