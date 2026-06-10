import Icon from '../../atoms/Icon/Icon'
import './StatCard.css'

export default function StatCard({ icon, value, label }) {
  return (
    <div className="hero__stat">
      <Icon name={icon} />
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}
