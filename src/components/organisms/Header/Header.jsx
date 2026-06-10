import { useState, useEffect } from 'react'
import Logo from '../../atoms/Logo/Logo'
import NavItem from '../../molecules/NavItem/NavItem'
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
        <Logo className="header__logo" onClick={closeMenu} />

        <nav className={`header__nav${menuOpen ? ' header__nav--open' : ''}`} aria-label="Основная навигация">
          <ul className="header__nav-list">
            <NavItem to="/" end onClick={closeMenu}>Главная</NavItem>
            <NavItem to="/catalog" onClick={closeMenu}>Каталог</NavItem>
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
