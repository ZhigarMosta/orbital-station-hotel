import { NavLink } from 'react-router-dom'
import Icon from '../Icon/Icon'

export default function Logo({ className = '', onClick }) {
  return (
    <NavLink to="/" className={className} onClick={onClick}>
      <Icon name="fa-satellite-dish" />
      <span>Orbital Hotel</span>
    </NavLink>
  )
}
