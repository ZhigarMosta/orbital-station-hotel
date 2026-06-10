import FeatureCard from '../../molecules/FeatureCard/FeatureCard'
import { FEATURES } from '../../../data/homeData'
import './FeaturesSection.css'

export default function FeaturesSection() {
  return (
    <section className="section features">
      <div className="container">
        <h2 className="section-title">Почему Orbital Hotel?</h2>
        <p className="section-subtitle">Всё, что делает ваш космический отдых незабываемым</p>
        <ul className="features__grid">
          {FEATURES.map((f) => (
            <FeatureCard key={f.id} icon={f.icon} title={f.title} desc={f.desc} />
          ))}
        </ul>
      </div>
    </section>
  )
}
