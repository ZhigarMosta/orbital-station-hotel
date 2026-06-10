import MainLayout from '../../templates/MainLayout/MainLayout'
import HeroSection from '../../organisms/HeroSection/HeroSection'
import AboutSection from '../../organisms/AboutSection/AboutSection'
import FeaturesSection from '../../organisms/FeaturesSection/FeaturesSection'
import TestimonialsSection from '../../organisms/TestimonialsSection/TestimonialsSection'
import CtaSection from '../../organisms/CtaSection/CtaSection'
import './HomePage.css'

export default function HomePage() {
  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CtaSection />
    </MainLayout>
  )
}
