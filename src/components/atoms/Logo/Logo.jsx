import { NavLink } from 'react-router-dom'
import Icon from '../Icon/Icon'
import './Logo.css'

/**
 * Atom: brand logo linking to the home route.
 * Visual styling comes from the `className` provided by the host
 * (e.g. "header__logo" / "footer__logo") so the look stays contextual.
 */
export default function Logo({ className = '', onClick }) {
  return (
    <NavLink to="/" className={className} onClick={onClick}>
      <Icon name="fa-satellite-dish" />
      <span>Orbital Hotel</span>
    </NavLink>
  )
}
