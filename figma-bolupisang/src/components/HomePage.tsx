import React from 'react'
import { HeroSection } from './HeroSection'
import { OurStorySection } from './OurStorySection'
import { FeaturedProductsSection } from './FeaturedProductsSection'
import { TestimonialsSection } from './TestimonialsSection'

export const HomePage: React.FC = () => (
  <>
    <HeroSection />
    <OurStorySection />
    <FeaturedProductsSection />
    <TestimonialsSection />
  </>
)
