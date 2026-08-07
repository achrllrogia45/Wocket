import React from 'react'
import { HeroSection } from '../components/home/HeroSection'
import { OurStorySection } from '../components/home/OurStorySection'
import { FeaturedProductsSection } from '../components/home/FeaturedProductsSection'
import { TestimonialsSection } from '../components/home/TestimonialsSection'

export const HomePage: React.FC = () => (
  <>
    <HeroSection />
    <OurStorySection />
    <FeaturedProductsSection />
    <TestimonialsSection />
  </>
)
