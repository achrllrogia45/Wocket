import React from 'react'
import { Button } from '../ui/Button'
import { ArrowButton } from '../ui/ArrowButton'

export const FeaturedProductsSection: React.FC = () => {
  return (
    <section className="bg-bg-light-cream px-4 sm:px-10 py-[60px]">
      <div className="max-w-[1440px] mx-auto">
        {/* Section header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-text-primary text-[32px] font-bold font-display mb-1">
              Dimasak Dadakan
            </h2>
            <p className="text-text-secondary text-[13px] font-body">
              Langsung dikirim setelah keluar dari oven.
            </p>
          </div>
          {/* Arrow nav buttons */}
          <div className="hidden sm:flex items-center gap-2">
            <ArrowButton direction="left" />
            <ArrowButton direction="right" />
          </div>
        </div>

        {/* Bento grid layout */}
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 mb-8">
          {/* Large card - left 50% */}
          <div className="bg-white rounded-lg border border-border-lighter p-6 flex flex-col gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-border-light">
            <div className="relative w-full h-[320px] rounded-xl overflow-hidden">
              <img src="/assets/3.jpg" alt="Bolu Pisang Besar" className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 bg-accent rounded-xl px-3 py-1">
                <span className="text-badge-brown text-[11px] font-semibold font-body">
                  Produk Paling TOP
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <h3 className="text-text-primary text-[24px] font-bold font-display">
                Bolu Pisang Besar
              </h3>
              <span className="text-primary text-[13px] font-semibold font-body">
                52K
              </span>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="bg-bg-light-cream text-primary text-[11px] font-medium px-3 py-1 rounded-sm font-body">
                Pisang
              </span>
              <span className="bg-bg-light-cream text-primary text-[11px] font-medium px-3 py-1 rounded-sm font-body">
                Besar
              </span>
            </div>
            <p className="text-text-secondary text-[13px] leading-relaxed font-body">
              Porsi terbesar dan pilihan terbaik untuk menambah menu cemilan dalam acara keluarga. berat sekitar 1000gr.
            </p>
          </div>

          {/* Right side - Small cards + Banner */}
          <div className="flex flex-col gap-6">
            {/* Small cards side by side */}
            <div className="grid grid-cols-2 gap-6">
              {/* Small card 1 */}
              <div className="bg-white rounded-lg border border-border-lighter p-5 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-border-light">
                <div className="w-full h-[192px] rounded-xl overflow-hidden">
                  <img src="/assets/4.jpg" alt="Bolu Pisang Sedang" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-text-primary text-base font-bold font-display mb-1">
                    Bolu Pisang Sedang
                  </h3>
                  <span className="text-primary text-[13px] font-semibold font-body">
                    24K
                  </span>
                  <p className="text-text-secondary text-[11px] leading-relaxed mt-1 font-body">
                    lorem ipsum dolor sit amet
                  </p>
                </div>
              </div>

              {/* Small card 2 */}
              <div className="bg-white rounded-lg border border-border-lighter p-5 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-border-light">
                <div className="w-full h-[192px] rounded-xl overflow-hidden">
                  <img src="/assets/5.jpg" alt="Bolu Onjtbekoek" className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-text-primary text-base font-bold font-display mb-1">
                    Bolu Onjtbekoek
                  </h3>
                  <span className="text-primary text-[13px] font-semibold font-body">
                    40k
                  </span>
                  <p className="text-text-secondary text-[11px] leading-relaxed mt-1 font-body">
                    lorem ipsum dolor sit amet
                  </p>
                </div>
              </div>
            </div>

            {/* Banner card - below small cards */}
            <div className="rounded-lg p-8 flex flex-col items-center justify-center text-center gap-4 min-h-[200px] bg-brown">
              <div>
                <h3 className="text-white text-[24px] font-bold font-display mb-2">
                  Ada Banyak Lagi
                </h3>
                <p className="text-white text-[13px] font-body">
                  Sesuaikan selera dengan berbagai kue kami
                </p>
              </div>
              <Button
                variant="secondary"
                className="!bg-accent !text-badge-brown !rounded-xs"
              >
                Lihat Katalog
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
