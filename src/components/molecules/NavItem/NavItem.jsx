import { NavLink } from 'react-router-dom'
import './NavItem.css'

/**
 * Molecule: single navigation item used inside the header nav list.
 * Highlights itself when its route is active.
 */
export default function NavItem({ to, end = false, onClick, children }) {
  return (
    <li>
      <NavLink
        to={to}
        end={end}
        onClick={onClick}
        className={({ isActive }) =>
          isActive ? 'header__link header__link--active' : 'header__link'
        }
      >
        {children}
      </NavLink>
    </li>
  )
}
