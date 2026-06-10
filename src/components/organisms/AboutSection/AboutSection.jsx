import Icon from '../../atoms/Icon/Icon'
import Button from '../../atoms/Button/Button'
import './AboutSection.css'

export default function AboutSection() {
  return (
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
            <Button to="/catalog" variant="primary" icon="fa-list" style={{ marginTop: '12px' }}>
              Наш каталог
            </Button>
          </div>
          <div className="about__cards">
            <div className="about__card about__card--1">
              <Icon name="fa-award" />
              <h3>Лидер отрасли</h3>
              <p>Лучший космический туроператор по версии Space Travel Awards 2025</p>
            </div>
            <div className="about__card about__card--2">
              <Icon name="fa-leaf" />
              <h3>Экоинициатива</h3>
              <p>Солнечные панели покрывают 100% энергопотребления станции</p>
            </div>
            <div className="about__card about__card--3">
              <Icon name="fa-globe" />
              <h3>Глобальное сообщество</h3>
              <p>Гости из 47 стран объединились в клуб орбитальных путешественников</p>
            </div>
            <div className="about__card about__card--4">
              <Icon name="fa-microscope" />
              <h3>Наука + туризм</h3>
              <p>Гости участвуют в реальных научных экспериментах на борту</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
