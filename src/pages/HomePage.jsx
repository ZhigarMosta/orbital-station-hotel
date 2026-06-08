import { Link } from 'react-router-dom'
import './HomePage.css'

const STATS = [
  { icon: 'fa-satellite', value: '400 км', label: 'Над Землёй' },
  { icon: 'fa-users', value: '1 200+', label: 'Гостей в год' },
  { icon: 'fa-star', value: '4.98', label: 'Средняя оценка' },
  { icon: 'fa-earth-americas', value: '16×', label: 'Восходов в сутки' },
]

const FEATURES = [
  {
    icon: 'fa-bed',
    title: 'Уникальные каюты',
    desc: 'Каждая каюта — отдельный мир с панорамным видом на Землю, Луну или звёздное небо.',
  },
  {
    icon: 'fa-utensils',
    title: 'Гастрономия на орбите',
    desc: 'Ресторан «Зенит» — молекулярная кухня с видом на 16 закатов в сутки.',
  },
  {
    icon: 'fa-rocket',
    title: 'Маршруты к Луне и Марсу',
    desc: 'Организуем экспедиции к Луне и полёты к Марсу для самых смелых исследователей.',
  },
  {
    icon: 'fa-spa',
    title: 'SPA в невесомости',
    desc: 'Почувствуйте абсолютное расслабление в условиях микрогравитации.',
  },
  {
    icon: 'fa-shield-halved',
    title: 'Полная безопасность',
    desc: 'Многоуровневые системы жизнеобеспечения и опытный экипаж обеспечат комфорт.',
  },
  {
    icon: 'fa-headset',
    title: 'Поддержка 24/7',
    desc: 'Персональный AI-ассистент и живой батлер готовы помочь в любое время.',
  },
]

const TESTIMONIALS = [
  {
    name: 'Алексей Кириллов',
    role: 'Технологический предприниматель',
    text: 'Провёл здесь медовый месяц. Смотреть на Землю из иллюминатора люкса — это невозможно описать словами. Orbital Hotel изменил мои представления о роскоши.',
    stars: 5,
  },
  {
    name: 'Мария Вестникова',
    role: 'Журналист, Forbes',
    text: 'Восемь восходов солнца за завтраком — это я называю экзотикой. Сервис безупречен, еда фантастическая, а вид... вид меняет человека навсегда.',
    stars: 5,
  },
  {
    name: 'Джеймс Харрисон',
    role: 'Венчурный инвестор',
    text: 'Выход в открытый космос занял всего два часа, но этот опыт не заменит ни одна медитационная практика на Земле. Уже бронирую маршрут на Луну.',
    stars: 5,
  },
]

export default function HomePage() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="stars-bg" aria-hidden="true"></div>
        <div className="hero__orbs" aria-hidden="true">
          <div className="hero__orb hero__orb--1"></div>
          <div className="hero__orb hero__orb--2"></div>
        </div>

        <div className="container hero__content">
          <div className="hero__badge">
            <i className="fa-solid fa-satellite-dish" aria-hidden="true"></i>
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
            <Link to="/catalog" className="btn btn-primary">
              <i className="fa-solid fa-rocket" aria-hidden="true"></i>
              Смотреть каталог
            </Link>
            <a href="#about" className="btn btn-outline">
              <i className="fa-solid fa-circle-play" aria-hidden="true"></i>
              Узнать больше
            </a>
          </div>
          <div className="hero__stats">
            {STATS.map((s, i) => (
              <div key={i} className="hero__stat">
                <i className={`fa-solid ${s.icon}`} aria-hidden="true"></i>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__earth" aria-hidden="true">
          <div className="hero__earth-ball"></div>
          <div className="hero__earth-glow"></div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="section about" id="about">
        <div className="container">
          <h2 className="section-title">О нас</h2>
          <p className="section-subtitle">
            Orbital Station Hotel — первая в мире коммерческая орбитальная гостиница
          </p>

          <div className="about__grid">
            <div className="about__text">
              <p>
                Основанная в 2024 году командой инженеров, архитекторов и специалистов по
                гостеприимству, Orbital Station Hotel воплощает мечту человечества о жизни
                среди звёзд. Наша станция выведена на орбиту высотой 400 км и предлагает
                непревзойдённый опыт для состоятельных путешественников по всему миру.
              </p>
              <p>
                Мы сотрудничаем с ведущими космическими агентствами и частными компаниями,
                чтобы обеспечить максимальный уровень безопасности и комфорта. Каждый гость
                проходит трёхдневную подготовку на нашем тренировочном центре перед полётом.
              </p>
              <p>
                С 2025 года мы приняли более 1 200 гостей из 47 стран мира. Средняя оценка
                гостей — 4.98 из 5. Мы гордимся тем, что меняем представление людей о том,
                что значит настоящий отдых.
              </p>
              <Link to="/catalog" className="btn btn-primary" style={{ marginTop: '12px' }}>
                <i className="fa-solid fa-list" aria-hidden="true"></i>
                Наш каталог
              </Link>
            </div>
            <div className="about__cards">
              <div className="about__card about__card--1">
                <i className="fa-solid fa-award" aria-hidden="true"></i>
                <h3>Лидер отрасли</h3>
                <p>Лучший космический туроператор по версии Space Travel Awards 2025</p>
              </div>
              <div className="about__card about__card--2">
                <i className="fa-solid fa-leaf" aria-hidden="true"></i>
                <h3>Экоинициатива</h3>
                <p>Солнечные панели покрывают 100% энергопотребления станции</p>
              </div>
              <div className="about__card about__card--3">
                <i className="fa-solid fa-globe" aria-hidden="true"></i>
                <h3>Глобальное сообщество</h3>
                <p>Гости из 47 стран объединились в клуб орбитальных путешественников</p>
              </div>
              <div className="about__card about__card--4">
                <i className="fa-solid fa-microscope" aria-hidden="true"></i>
                <h3>Наука + туризм</h3>
                <p>Гости участвуют в реальных научных экспериментах на борту</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="section features">
        <div className="container">
          <h2 className="section-title">Почему Orbital Hotel?</h2>
          <p className="section-subtitle">Всё, что делает ваш космический отдых незабываемым</p>
          <ul className="features__grid">
            {FEATURES.map((f, i) => (
              <li key={i} className="features__item">
                <div className="features__icon">
                  <i className={`fa-solid ${f.icon}`} aria-hidden="true"></i>
                </div>
                <h3 className="features__title">{f.title}</h3>
                <p className="features__desc">{f.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="section testimonials">
        <div className="container">
          <h2 className="section-title">Отзывы гостей</h2>
          <p className="section-subtitle">Те, кто уже побывал на орбите</p>
          <div className="testimonials__grid">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="testimonial">
                <div className="testimonial__stars" aria-label={`${t.stars} из 5 звёзд`}>
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <i key={j} className="fa-solid fa-star" aria-hidden="true"></i>
                  ))}
                </div>
                <p className="testimonial__text">«{t.text}»</p>
                <div className="testimonial__author">
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="section cta-section">
        <div className="stars-bg" aria-hidden="true"></div>
        <div className="container cta-section__inner">
          <h2 className="cta-section__title">Готовы покорить космос?</h2>
          <p className="cta-section__desc">
            Места ограничены. Бронируйте своё путешествие прямо сейчас.
          </p>
          <Link to="/catalog" className="btn btn-primary">
            <i className="fa-solid fa-rocket" aria-hidden="true"></i>
            Выбрать тур
          </Link>
        </div>
      </section>
    </>
  )
}
