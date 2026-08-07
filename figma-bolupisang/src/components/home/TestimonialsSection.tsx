import React from 'react'
import reviewsData from '../../data/reviews.json'

interface Testimonial {
  name: string
  avatar?: string
  rating: number
  review: string
}

const testimonials: Testimonial[] = reviewsData.reviews
// doubled list → CSS animation translates by exactly half the track, so it
// loops seamlessly (position 0 == position 5 when it wraps)
const loop = [...testimonials, ...testimonials]

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="px-4 sm:px-10 py-[60px] bg-bg-cream overflow-hidden">
      <div className="max-w-[1440px] mx-auto">
        {/* Section header */}
        <div className="text-center mb-10">
          <h2 className="text-text-primary text-[32px] font-bold mb-2 font-display">
            Disukai Banyak Orang
          </h2>
          <div className="flex flex-col items-center gap-2 mt-4">
            <div className="flex items-center gap-2">
              {[...Array(5)].map((_, i) => (
                <svg key={i} width="20" height="19" viewBox="0 0 20 19" fill="none">
                  <path d="M10 0L12.45 7.26L20 7.26L13.75 11.74L16.18 19L10 14.52L3.82 19L6.25 11.74L0 7.26L7.55 7.26L10 0Z" fill="#755b00"/>
                </svg>
              ))}
            </div>
            <span className="text-[11px] font-body text-text-muted">
              Ulasan Google Maps
            </span>
          </div>
        </div>

        {/* Infinite auto-scrolling track — pure CSS animation, no JS glitch */}
        <div className="overflow-hidden">
          <div
            className="flex gap-6"
            style={{
              animation: 'marquee 30s linear infinite',
              width: 'max-content',
            }}
          >
            {loop.map((testimonial, k) => (
              <div
                key={k}
                className="w-[calc((100vw-40px-2*24px)/3)] max-w-[448px] md:w-[calc((100vw-80px-2*24px)/3)] lg:w-[420px] flex-shrink-0 rounded-lg p-6 lg:p-8 flex flex-col gap-4 relative overflow-hidden border border-primary/10 bg-bg-light-cream"
              >
                {/* Decorative overlay shape - top-right rotated square */}
                <div className="absolute top-0 right-0 w-[120px] h-[120px] rounded-xl -translate-y-[30%] translate-x-[30%] rotate-[15deg] z-0 bg-primary/20" />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Rating stars */}
                  <div className="flex gap-1 mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} width="16" height="16" viewBox="0 0 20 19" fill="none">
                        <path d="M10 0L12.45 7.26L20 7.26L13.75 11.74L16.18 19L10 14.52L3.82 19L6.25 11.74L0 7.26L7.55 7.26L10 0Z" fill="currentColor" className="text-accent"/>
                      </svg>
                    ))}
                  </div>

                  {/* Review text */}
                  <p className="text-[11px] leading-[1.7] flex-1 text-text-secondary font-body">
                    {testimonial.review}
                  </p>

                  {/* Author section - avatar + name */}
                  <div className="flex items-center gap-4 mt-4">
                    {testimonial.avatar ? (
                      <img
                        src={testimonial.avatar}
                        alt={`Foto ${testimonial.name}`}
                        className="w-12 h-12 rounded-xl flex-shrink-0 object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-xl flex-shrink-0 bg-primary/20" />
                    )}
                    <div>
                      <div className="text-text-primary text-base font-bold font-body">
                        {testimonial.name}
                      </div>
                      <div className="mt-0.5 text-[11px] text-text-muted font-body">
                        Ulasan Google Maps
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee keyframes — translate by half the track width for a seamless loop */}
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
