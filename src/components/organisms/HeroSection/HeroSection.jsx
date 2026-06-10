import Icon from '../../atoms/Icon/Icon'
import Button from '../../atoms/Button/Button'
import StatCard from '../../molecules/StatCard/StatCard'
import { STATS } from '../../../data/homeData'
import './HeroSection.css'

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="stars-bg" aria-hidden="true"></div>
      <div className="hero__orbs" aria-hidden="true">
        <div className="hero__orb hero__orb--1"></div>
        <div className="hero__orb hero__orb--2"></div>
      </div>

      <div className="container hero__content">
        <div className="hero__badge">
          <Icon name="fa-satellite-dish" />
          Открыто бронирование 2027
        </div>
        <h1 className="hero__title">
          Первый роскошный отель<br />
          <span className="hero__title-accent">на орбите Земли</span>
        </h1>
        <p className="hero__desc">
          400 километров над планетой. 16 восходов солнца в день. Невесомость, звёзды
          и всё удобства пятизвёздочного курорта — в одном месте.
        </p>
        <div className="hero__actions">
          <Button to="/catalog" variant="primary" icon="fa-rocket">
            Смотреть каталог
          </Button>
          <Button href="#about" variant="outline" icon="fa-circle-play">
            Узнать больше
          </Button>
        </div>
        <div className="hero__stats">
          {STATS.map((s) => (
            <StatCard key={s.id} icon={s.icon} value={s.value} label={s.label} />
          ))}
        </div>
      </div>

      <div className="hero__earth" aria-hidden="true">
        <div className="hero__earth-ball"></div>
        <div className="hero__earth-glow"></div>
      </div>
    </section>
  )
}
