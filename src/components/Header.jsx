import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import './Header.css'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="container header__inner">
        <NavLink to="/" className="header__logo" onClick={closeMenu}>
          <i className="fa-solid fa-satellite-dish" aria-hidden="true"></i>
          <span>Orbital Hotel</span>
        </NavLink>

        <nav className={`header__nav${menuOpen ? ' header__nav--open' : ''}`} aria-label="Основная навигация">
          <ul className="header__nav-list">
            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? 'header__link header__link--active' : 'header__link'} end onClick={closeMenu}>
                Главная
              </NavLink>
            </li>
            <li>
              <NavLink to="/catalog" className={({ isActive }) => isActive ? 'header__link header__link--active' : 'header__link'} onClick={closeMenu}>
                Каталог
              </NavLink>
            </li>
          </ul>
        </nav>

        <button
          className={`header__burger${menuOpen ? ' header__burger--active' : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}
