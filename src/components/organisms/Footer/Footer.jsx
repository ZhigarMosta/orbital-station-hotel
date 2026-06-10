import { NavLink } from 'react-router-dom'
import Logo from '../../atoms/Logo/Logo'
import Icon from '../../atoms/Icon/Icon'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer" id="contacts">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo className="footer__logo" />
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
              <Icon name="fa-envelope" />
              <a href="mailto:info@orbital-hotel.space">info@orbital-hotel.space</a>
            </li>
            <li>
              <Icon name="fa-phone" />
              <a href="tel:+78001234567">+7 800 123-45-67</a>
            </li>
            <li>
              <Icon name="fa-location-dot" />
              <span>Орбита Земли, 400 км над уровнем моря</span>
            </li>
          </ul>
        </div>

        <div className="footer__social">
          <h3 className="footer__heading">Соцсети</h3>
          <div className="footer__socials">
            <a href="#" className="footer__social-link" aria-label="Telegram">
              <Icon name="fa-telegram" prefix="fa-brands" />
            </a>
            <a href="#" className="footer__social-link" aria-label="VK">
              <Icon name="fa-vk" prefix="fa-brands" />
            </a>
            <a href="#" className="footer__social-link" aria-label="YouTube">
              <Icon name="fa-youtube" prefix="fa-brands" />
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>&copy; 2026 Orbital Station Hotel. Все права защищены.</p>
          <p className="footer__bottom-right">Сделано с <Icon name="fa-heart" /> среди звёзд</p>
        </div>
      </div>
    </footer>
  )
}
