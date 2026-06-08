import { NavLink } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" id="contacts">
      <div className="container footer__inner">
        <div className="footer__brand">
          <NavLink to="/" className="footer__logo">
            <i className="fa-solid fa-satellite-dish" aria-hidden="true"></i>
            <span>Orbital Hotel</span>
          </NavLink>
          <p className="footer__tagline">Первый роскошный отель на орбите Земли</p>
        </div>

        <div className="footer__nav">
          <h3 className="footer__heading">Навигация</h3>
          <ul className="footer__links">
            <li><NavLink to="/">Главная</NavLink></li>
            <li><NavLink to="/catalog">Каталог</NavLink></li>
            <li><a href="#about">О нас</a></li>
          </ul>
        </div>

        <div className="footer__contacts">
          <h3 className="footer__heading">Контакты</h3>
          <ul className="footer__contact-list">
            <li>
              <i className="fa-solid fa-envelope" aria-hidden="true"></i>
              <a href="mailto:info@orbital-hotel.space">info@orbital-hotel.space</a>
            </li>
            <li>
              <i className="fa-solid fa-phone" aria-hidden="true"></i>
              <a href="tel:+78001234567">+7 800 123-45-67</a>
            </li>
            <li>
              <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
              <span>Орбита Земли, 400 км над уровнем моря</span>
            </li>
          </ul>
        </div>

        <div className="footer__social">
          <h3 className="footer__heading">Соцсети</h3>
          <div className="footer__socials">
            <a href="#" className="footer__social-link" aria-label="Telegram">
              <i className="fa-brands fa-telegram" aria-hidden="true"></i>
            </a>
            <a href="#" className="footer__social-link" aria-label="VK">
              <i className="fa-brands fa-vk" aria-hidden="true"></i>
            </a>
            <a href="#" className="footer__social-link" aria-label="YouTube">
              <i className="fa-brands fa-youtube" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; 2026 Orbital Station Hotel. Все права защищены.</p>
          <p className="footer__bottom-right">Сделано с <i className="fa-solid fa-heart" aria-hidden="true"></i> среди звёзд</p>
        </div>
      </div>
    </footer>
  )
}
