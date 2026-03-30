import CategoriesSection from '../components/home/CategoriesSection'
import FeaturedSection from '../components/home/FeaturedSection'
import FinalCtaSection from '../components/home/FinalCtaSection'
import HeroSection from '../components/home/HeroSection'
import HowItWorksSection from '../components/home/HowItWorksSection'
import PromoBanner from '../components/home/PromoBanner'
import TestimonialsSection from '../components/home/TestimonialsSection'

function HomePage() {
  return (
    <div className="space-y-24 pb-10">
      <HeroSection />
      <FeaturedSection />
      <CategoriesSection />
      <HowItWorksSection />
      <PromoBanner />
      <TestimonialsSection />
      <FinalCtaSection />
    </div>
  )
}

export default HomePage
