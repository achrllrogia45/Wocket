import React from 'react'

interface GradientHeroProps {
  imageSrc: string
  imageAlt: string
  children: React.ReactNode
  containerPadding?: string
  imagePosition?: 'center' | 'top'
}

export const GradientHero: React.FC<GradientHeroProps> = ({
  imageSrc,
  imageAlt,
  children,
  containerPadding = 'pt-[400px]',
  imagePosition = 'center',
}) => (
  <div className="bg-bg-cream min-h-screen text-text-secondary pb-16 font-body relative">
    {/* Banner with gradient overlay */}
    <div className="absolute top-0 left-0 w-full h-[580px] overflow-hidden">
      <img
        src={imageSrc}
        alt={imageAlt}
        className={`w-full h-full object-cover ${imagePosition === 'top' ? 'object-top' : 'object-center'}`}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent from-0% via-bg-cream/85 via-35% to-bg-cream to-60%" />
    </div>

    {/* Main Section - overlaps banner */}
    <section className={`relative px-4 sm:px-10 ${containerPadding} pb-16 max-w-[1440px] mx-auto`}>
      {children}
    </section>
  </div>
)
