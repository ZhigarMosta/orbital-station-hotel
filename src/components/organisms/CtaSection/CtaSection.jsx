import Button from '../../atoms/Button/Button'
import './CtaSection.css'

export default function CtaSection() {
  return (
    <section className="section cta-section">
      <div className="stars-bg" aria-hidden="true"></div>
      <div className="container cta-section__inner">
        <h2 className="cta-section__title">Готовы покорить космос?</h2>
        <p className="cta-section__desc">
          Места ограничены. Бронируйте своё путешествие прямо сейчас.
        </p>
        <Button to="/catalog" variant="primary" icon="fa-rocket">
          Выбрать тур
        </Button>
      </div>
    </section>
  )
}
