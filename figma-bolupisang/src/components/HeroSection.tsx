import React from 'react'

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full h-[819px] overflow-hidden bg-bg-cream">
      {/* Background: full-cover hand-drawn sketch illustration */}
      <img
        src="/assets/home.png"
        alt="Dapur Bu Wita sketch"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Text content positioned on left */}
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-10 h-full flex items-center">
        <div className="max-w-[592px] bg-bg-cream/90 backdrop-blur-sm rounded-2xl p-8 sm:p-10 shadow-md">
          {/* Label */}
          <span className="text-primary text-xs font-bold uppercase tracking-[0.13em] font-body block mb-4">
            Sejak 2012
          </span>

          {/* Main heading */}
          <h1 className="text-text-primary text-4xl sm:text-[36px] font-bold font-display leading-[1.47] mb-6">
            Kehangatan Pembangkit Nostalgia
          </h1>

          {/* Quote */}
          <p className="text-text-secondary italic text-lg leading-[1.6] font-body">
            "Saya menyukai bolu pisang dan istri saya memiliki bakat disana sehingga saya membantu membuka toko berkat masakan istri saya ."
          </p>
        </div>
      </div>
    </section>
  )
}
