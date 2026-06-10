import Icon from '../../atoms/Icon/Icon'
import './FeatureCard.css'

/**
 * Molecule: a feature item ("Почему Orbital Hotel?" grid).
 */
export default function FeatureCard({ icon, title, desc }) {
  return (
    <li className="features__item">
      <div className="features__icon">
        <Icon name={icon} />
      </div>
      <h3 className="features__title">{title}</h3>
      <p className="features__desc">{desc}</p>
    </li>
  )
}
