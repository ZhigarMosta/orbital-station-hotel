import Icon from '../../atoms/Icon/Icon'
import './TestimonialCard.css'

export default function TestimonialCard({ name, role, text, stars }) {
  return (
    <div className="testimonial">
      <div className="testimonial__stars">
        {Array.from({ length: stars }).map((_, j) => (
          <Icon key={j} name="fa-star" />
        ))}
      </div>
      <p className="testimonial__text">«{text}»</p>
      <div className="testimonial__author">
        <strong>{name}</strong>
        <span>{role}</span>
      </div>
    </div>
  )
}
