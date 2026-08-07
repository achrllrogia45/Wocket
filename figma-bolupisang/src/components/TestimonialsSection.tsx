import React from 'react'

interface Testimonial {
  name: string
  review: string
  rating: number
  source: string
}

export const TestimonialsSection: React.FC = () => {
  const testimonials: Testimonial[] = [
    {
      name: 'Dwi Ismi',
      review: 'Salah satu opsi oleh" yang anti mainstream di bandung, yg kebanyakan bolu susu. Disini jualnya bolu Bolu pisang.. rasanya enak, harga masih terjangkau. Ada bolu tape, jajanan tradisional dll. Ada juga produk oleh" punya brand lain.',
      rating: 5,
      source: 'Ulasan Google Maps'
    },
    {
      name: 'Rani R.',
      review: 'Opsi oleh-oleh setelah berapa tahun sering bolak-balik nginep di rumah kakak ipar di Antapani wkwkwk. Cukup lengkap menu nya juga anti-main stream yaa. Info ibu-ibu yang lagi anter temen nya cari oleh-oleh, yang spesial disini bolu pisang sama bolu tape .',
      rating: 5,
      source: 'Pengguna Go-Food'
    },
    {
      name: 'Ridwan',
      review: 'Bolu pisang di sini rasanya tidak berubah sedari dulu , enakkkk..... sekarang tempatnya lebih besar sedikit, lebih lengkap jg berbagai macam bolu , juga banyak snack\'berjajar rapi staff sekrang lebih ramah" ....upgrade nya bagus',
      rating: 5,
      source: 'Ulasan Google Maps'
    }
  ]

  const avatarColors = ['bg-primary/20', 'bg-primary/30', 'bg-primary/15']

  return (
    <section className="px-4 sm:px-10 py-[60px] bg-bg-cream">
      <div className="max-w-[1440px] mx-auto">
        {/* Section header */}
        <div className="text-center mb-10">
          <h2 className="text-text-primary text-[32px] font-bold mb-2 font-display">
            Disukai Banyak Orang
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            {[...Array(5)].map((_, i) => (
              <svg key={i} width="20" height="19" viewBox="0 0 20 19" fill="none">
                <path d="M10 0L12.45 7.26L20 7.26L13.75 11.74L16.18 19L10 14.52L3.82 19L6.25 11.74L0 7.26L7.55 7.26L10 0Z" fill="#755b00"/>
              </svg>
            ))}
          </div>
        </div>

        {/* Testimonial cards - fixed 3-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="rounded-lg p-6 lg:p-8 flex flex-col gap-4 relative overflow-hidden border border-primary/10 bg-bg-light-cream"
            >
              {/* Decorative overlay shape - top-right rotated square */}
              <div
                className={`absolute top-0 right-0 w-[120px] h-[120px] rounded-xl -translate-y-[30%] translate-x-[30%] rotate-[15deg] z-0 ${
                  avatarColors[index]
                }`}
              />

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
                <p className="text-xs leading-[1.7] flex-1 text-text-secondary font-body">
                  {testimonial.review}
                </p>

                {/* Author section - avatar + name/source */}
                <div className="flex items-center gap-4 mt-4">
                  {/* Avatar - squarish rounded-xl */}
                  <div className={`w-12 h-12 rounded-xl flex-shrink-0 ${avatarColors[index]}`} />

                  {/* Name and source */}
                  <div>
                    <div className="text-text-primary text-base font-bold font-body">
                      {testimonial.name}
                    </div>
                    <div className="mt-0.5 text-xs text-text-muted font-body">
                      {testimonial.source}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
