import React from 'react'
import { useScrollReveal } from '../../utils/animate'

export const OurStorySection: React.FC = () => {
  const { ref, visible } = useScrollReveal()
  return (
    <section ref={ref} className={`bg-bg-cream px-4 sm:px-10 py-[60px] transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row md:items-center md:justify-center gap-[60px]">
        {/* Left - images */}
        <div className="flex-shrink-0 w-full md:w-[533px] flex gap-4 mx-auto md:mx-0">
          <div className="flex-1">
            <div className="w-full aspect-square rounded-sm mt-8 overflow-hidden">
              <img src="/assets/1.jpg" alt=""
                className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="flex-1">
            <div className="w-full aspect-square rounded-sm overflow-hidden">
              <img src="/assets/2.jpg" alt=""
                className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Right - content */}
        <div className="flex-1 w-full max-w-[566px] flex flex-col gap-4 mx-auto md:mx-0">
          {/* Label with divider */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-px bg-brown" />
            <span className="text-[11px] font-semibold tracking-[0.15em] uppercase text-brown font-body">
              KAMI BERMULA DARI DAPUR KECIL
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-text-primary text-[24px] font-bold leading-snug m-0 font-display">
            Sejarah: Sepotong kecil di keranjang warung
          </h2>

          {/* Paragraph 1 */}
          <p className="text-text-secondary text-[13px] leading-[1.7] m-0 font-body">
            Bu Wita dulunya menjual bolu perpotong ke pasar dan warung karena dukungan Pak Faisal suaminya yang menyukai bolu pisang, sedangkan pada masa itu jarang sekali penjual bolu pisang. Semakin waktu, bertambahlah penggemar Bolu Pisang Bu Wita sehingga dirintislah toko pertama Bolu Pisang Bu Wita pada tahun 2012.
          </p>

          {/* Paragraph 2 */}
          <p className="text-text-secondary text-[13px] leading-[1.7] m-0 font-body">
            Kami mampu bertahan melewati perang dagang kue dan mempertahankan konsistensi rasa dalam bolu untuk menjamin kualitas bahan baku yang kami pakai.
          </p>

          {/* Stats - two stacked groups separated by vertical divider */}
          <div className="flex items-start gap-6 mt-2">
            <div className="flex flex-col">
              <span className="text-base font-bold text-primary font-display">
                10 Tahun+
              </span>
              <span className="text-[11px] text-text-muted font-display">
                Konsisten Rasa
              </span>
            </div>
            <div className="w-px self-stretch my-1 bg-border-light" />
            <div className="flex flex-col">
              <span className="text-base font-bold text-primary font-display">
                100%
              </span>
              <span className="text-[11px] text-text-muted font-display">
                Bahan Alami
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
