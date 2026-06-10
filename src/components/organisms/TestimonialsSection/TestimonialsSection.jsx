import TestimonialCard from '../../molecules/TestimonialCard/TestimonialCard'
import { TESTIMONIALS } from '../../../data/homeData'
import './TestimonialsSection.css'

export default function TestimonialsSection() {
  return (
    <section className="section testimonials">
      <div className="container">
        <h2 className="section-title">Отзывы гостей</h2>
        <p className="section-subtitle">Те, кто уже побывал на орбите</p>
        <div className="testimonials__grid">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard
              key={t.id}
              name={t.name}
              role={t.role}
              text={t.text}
              stars={t.stars}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
