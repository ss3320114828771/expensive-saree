import HeroSection from '@/components/home/HeroSection'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import CategoryShowcase from '@/components/home/CategoryShowcase'
import Testimonials from '@/components/home/Testimonials'

export default function Home() {
  return (
    <div className="overflow-hidden">
      <HeroSection />
      <FeaturedProducts />
      <CategoryShowcase />
      <Testimonials />
    </div>
  )
}