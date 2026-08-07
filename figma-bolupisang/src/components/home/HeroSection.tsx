import React from 'react'

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full h-[819px] overflow-hidden bg-bg-cream">
      {/* Background: full-cover hand-drawn sketch illustration — gentle zoom-in on load */}
      <style>{`@keyframes heroImgOut{0%{opacity:0;transform:scale(1.06)}100%{opacity:1;transform:scale(1)}}@keyframes heroCardUp{0%{opacity:0;transform:translateY(32px)}100%{opacity:1;transform:translateY(0)}}`}</style>
      <img
        src="/assets/home.png"
        alt="Dapur Bu Wita sketch"
        className="absolute inset-0 w-full h-full object-cover animate-[heroImgOut_2.4s_ease-out_0s_both]"
      />

      {/* Text content positioned on left, pushed toward the bottom so the sketch shows above */}
      <div className="relative max-w-[1280px] mx-auto px-4 sm:px-10 h-full flex items-end pb-10">
        <div className="max-w-[592px] bg-bg-cream/90 backdrop-blur-sm rounded-2xl p-8 sm:p-10 shadow-md animate-[heroCardUp_1s_ease-out_.3s_both]">
          {/* Label */}
          <span className="text-primary text-[11px] font-bold uppercase tracking-[0.13em] font-body block mb-4">
            Sejak 2012
          </span>

          {/* Main heading */}
          <h1 className="text-text-primary text-[32px] font-bold font-display leading-[1.47] mb-6">
            Kehangatan Pembangkit Nostalgia
          </h1>

          {/* Quote */}
          <p className="text-text-secondary italic text-base leading-[1.6] font-body">
            "Saya menyukai bolu pisang dan istri saya memiliki bakat disana sehingga saya membantu membuka toko berkat masakan istri saya ."
          </p>
        </div>
      </div>
    </section>
  )
}
