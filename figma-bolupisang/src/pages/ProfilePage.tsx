import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export const ProfilePage: React.FC = () => {
  // Gold shine + star reveal: fires when the alami card enters the lower 1/3
  // of the viewport, replays on every scroll direction pass.
  const alamiRef = useRef<HTMLDivElement>(null)
  const [shineActive, setShineActive] = useState(false)

  useEffect(() => {
    const el = alamiRef.current
    if (!el) return
    const onScroll = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const threshold = vh * 0.33 // lower third of the screen
      // card top crossed above the 1/3 line → playing; below → reset
      setShineActive(rect.top < threshold && rect.bottom > 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <div className="bg-bg-cream min-h-screen text-text-secondary font-body">
      {/* ==============================
          HERO SECTION
          Full-width sketch background with text overlay
         ============================== */}
      <section className="relative w-full h-[614px] overflow-hidden bg-bg-cream">
        {/* Background: full-cover hand-drawn sketch illustration */}
        <img
          src="/assets/utensils-sketch.png"
          alt="Dapur Bu Wita sketch"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Text content positioned on left */}
        <div className="relative max-w-[1280px] mx-auto px-4 sm:px-10 h-full flex items-center">
          <div className="max-w-[592px] bg-bg-cream/90 backdrop-blur-sm rounded-2xl p-8 sm:p-10 shadow-md">
            {/* Label */}
            <span className="text-primary text-[11px] font-bold uppercase tracking-[0.13em] font-body block mb-4">
              Sejak 2012
            </span>

            {/* Main heading */}
            <h1 className="text-text-primary text-[32px] font-bold font-display leading-[1.47] mb-6">
              Kenali Kami Lebih Dalam            </h1>

            {/* Quote */}
            <p className="text-text-secondary italic text-base leading-[1.6] font-body">
              "Supaya bolu kami dapat anda cicipi penuh nikmat"
            </p>
          </div>
        </div>
      </section>

      {/* ==============================
          SEJARAH KAMI SECTION
          Two-column layout: text on left, illustration on right
         ============================== */}
      <section className="px-4 sm:px-10 py-16 bg-bg-cream">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left: Text block */}
            <div className="bg-bg-light-cream rounded-2xl p-8 sm:p-10 flex flex-col justify-center">
              <h2 className="text-text-primary text-[32px] font-bold font-display mb-5 leading-tight">
                Sejarah Kami
              </h2>
              <p className="text-text-secondary text-base leading-relaxed mb-8">
                Ucapan terimakasih kepada penggemar Bolu Pisang Bu WIta sejak masih dijual warungan hingga memiliki 12 cabang. Kami memberi apresiasi besar dengan menyediakan berbagai varian bolu dan memperbanyak cabang demi menjadi bagian dari oleh-oleh Bandung.
              </p>

              {/* Stats */}
              <div className="flex items-start gap-8">
                <div>
                  <span className="text-primary text-[24px] font-bold font-display block leading-tight">5+</span>
                  <span className="text-text-muted text-[13px] font-semibold font-body mt-1 block tracking-wide">Macam-macam Bolu</span>
                </div>
                <div className="border-l border-border-light pl-8">
                  <span className="text-primary text-[24px] font-bold font-display block leading-tight">12+</span>
                  <span className="text-text-muted text-[13px] font-semibold font-body mt-1 block tracking-wide">Cabang di Penjuru Bandung</span>
                </div>
              </div>
            </div>

            {/* Right: Large illustration */}
            <div className="rounded-2xl overflow-hidden">
              <img
                src="/assets/sejarah-photo-1.png"
                alt="Bolu dan pisang sketch"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==============================
          BAHAN ALAMI SECTION
         ============================== */}
      <section className="py-8 max-w-[1200px] mx-auto bg-bg-cream">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Bottom-Left: Utensils sketch image */}
          <div className="lg:col-span-4 rounded-2xl overflow-hidden border border-border-lighter">
            <img
              src="/assets/utensils-sketch.png"
              alt="Utensils sketch"
              className="w-full h-full object-cover min-h-[280px]"
            />
          </div>

          {/* Bottom-Right: "Bahan Akan Selalu Alami" overlay card — gold shine sweep + star reveal when the card crosses the lower 1/3 of the viewport */}
          <div ref={alamiRef} className="lg:col-span-8 bg-[#FF8667]/30 border border-border-lighter rounded-2xl p-8 sm:p-10 flex items-center gap-8">
            {/* Star icon — fades + spins in */}
            <div
              className={`flex-shrink-0 transition-all duration-1000 ease-out ${shineActive ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-50 -rotate-90'}`}
            >
              <svg width="33" height="33" viewBox="0 0 33 33" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M27 12L25.125 7.875L21 6L25.125 4.125L27 0L28.875 4.125L33 6L28.875 7.875L27 12ZM27 33L25.125 28.875L21 27L25.125 25.125L27 21L28.875 25.125L33 27L28.875 28.875L27 33ZM12 28.5L8.25 20.25L0 16.5L8.25 12.75L12 4.5L15.75 12.75L24 16.5L15.75 20.25L12 28.5Z" fill="#755B00" />
              </svg>
            </div>
            <div>
              <h3
                className="font-bold font-display text-[32px] mb-2 relative inline-block"
                style={{
                  backgroundImage: 'linear-gradient(110deg, #6b5b00 0%, #6b5b00 0%, #ffd700 15%, #fff3b0 30%, #ffd700 45%, #6b5b00 60%, #6b5b00 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  color: 'transparent',
                  backgroundSize: '300% 100%',
                  backgroundPosition: shineActive ? '100% 0' : '0% 0',
                  transition: 'background-position 2.8s ease-in-out',
                }}
              >
                Bahan Akan Selalu Alami
              </h3>
              <p className="text-text-secondary text-base leading-relaxed">
                Konsistensi rasa dan rasa yang bertahan adalah tugas utama kami. Nikmati kehangatan cita rasa Bolu Pisang Bu Wita bersama keluarga dan saudara tercinta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================
          MEET THE BAKER: Kenali Pemiliknya
          Owner photo on left, text + checkmarks on right
         ============================== */}
      <section className="px-4 sm:px-10 py-16 max-w-[1200px] mx-auto bg-[#E8E3C6]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Owner Photo */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative">
              <div className="absolute -top-2 -left-2 w-full h-full rounded-[20px] border-2 border-primary/30" />
              <div className="relative w-full max-w-[515px] aspect-square rounded-[20px] overflow-hidden shadow-md">
                <img
                  src="/assets/pak-faisal.png"
                  alt="Pak Faisal Syukur"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right: Details */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Section label */}
            <h2 className="text-text-primary text-[32px] font-bold font-display leading-tight">
              Kenali Pemiliknya
            </h2>
            {/* Name */}
            <span className="text-text-secondary text-[13px] font-semibold font-body">
              Pak Faisal Syukur
            </span>
            {/* Bio */}
            <p className="text-text-secondary text-[13px] sm:text-base leading-relaxed">
              Nama Bu Wita merupakan nama istrinya yang memiliki bakat dalam memasak kue. Dulunya Pak Faisal menginginkan Bolu Pisang, namun penjual bolu pisang sangatlah langka sehingga mereka berinisiatif mengambil peluang itu dan berbisnis dari langkah kecil, yaitu mejualnya perpotong di warung-warung.{' '}
            </p>
            {/* Verification badges */}
            <div className="flex flex-col gap-3 mt-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.43333 12.25L3.325 10.3833L1.225 9.91667L1.42917 7.75833L0 6.125L1.42917 4.49167L1.225 2.33333L3.325 1.86667L4.43333 0L6.41667 0.845833L8.4 0L9.50833 1.86667L11.6083 2.33333L11.4042 4.49167L12.8333 6.125L11.4042 7.75833L11.6083 9.91667L9.50833 10.3833L8.4 12.25L6.41667 11.4042L4.43333 12.25ZM5.80417 8.19583L9.1 4.9L8.28333 4.05417L5.80417 6.53333L4.55 5.30833L3.73333 6.125L5.80417 8.19583Z" fill="#695200" />
                  </svg>
                </span>
                <span className="text-text-primary text-[13px] font-semibold font-body">Terverifikasi halal</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4.8125 9.93109C4.49167 9.93109 4.1684 9.89463 3.84271 9.82171C3.51701 9.74879 3.18403 9.64428 2.84375 9.50817C2.96042 8.33178 3.30069 7.23317 3.86458 6.21234C4.42847 5.1915 5.15278 4.2922 6.0375 3.51442C4.96806 4.05886 4.04201 4.77831 3.25938 5.67275C2.47674 6.5672 1.92986 7.58803 1.61875 8.73525C1.57986 8.70609 1.5434 8.67449 1.50937 8.64046C1.47535 8.60643 1.43889 8.56997 1.4 8.53109C0.943056 8.07414 0.595486 7.56372 0.357292 6.99984C0.119097 6.43595 0 5.84775 0 5.23525C0 4.57414 0.13125 3.9422 0.39375 3.33942C0.65625 2.73664 1.02083 2.20192 1.4875 1.73525C2.275 0.947753 3.29583 0.434906 4.55 0.196711C5.80417 -0.0414833 7.56389 -0.0633583 9.82917 0.131086C10.0042 2.4547 9.975 4.22657 9.74167 5.44671C9.50833 6.66685 9.00278 7.66581 8.225 8.44359C7.74861 8.91998 7.21632 9.28699 6.62813 9.54463C6.03993 9.80227 5.43472 9.93109 4.8125 9.93109Z" fill="#695200" />
                  </svg>
                </span>
                <span className="text-text-primary text-[13px] font-semibold font-body">Sudah berizin usaha P-IRT</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==============================
          QUALITY PROMISE: Jaminan Kualitas
          Centered title with underline + 3-column grid
         ============================== */}
      <section className="px-4 sm:px-10 py-16 max-w-[1200px] mx-auto bg-bg-cream">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-text-primary text-[24px] sm:text-[28px] font-bold font-display text-center mb-2">
            Jaminan Kualitas
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 - Segar dari Oven */}
          <div className="bg-bg-cream border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="text-primary mb-3">
              <svg width="33" height="24" viewBox="0 0 33 24" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M7.5 24C6.25 24 5.1875 23.5625 4.3125 22.6875C3.4375 21.8125 3 20.75 3 19.5H0V3C0 2.175 0.29375 1.46875 0.88125 0.88125C1.46875 0.29375 2.175 0 3 0H24V6H28.5L33 12V19.5H30C30 20.75 29.5625 21.8125 28.6875 22.6875C27.8125 23.5625 26.75 24 25.5 24C24.25 24 23.1875 23.5625 22.3125 22.6875C21.4375 21.8125 21 20.75 21 19.5H12C12 20.75 11.5625 21.8125 10.6875 22.6875C9.8125 23.5625 8.75 24 7.5 24ZM7.5 21C7.925 21 8.28125 20.8563 8.56875 20.5688C8.85625 20.2812 9 19.925 9 19.5C9 19.075 8.85625 18.7188 8.56875 18.4312C8.28125 18.1437 7.925 18 7.5 18C7.075 18 6.71875 18.1437 6.43125 18.4312C6.14375 18.7188 6 19.075 6 19.5C6 19.925 6.14375 20.2812 6.43125 20.5688C6.71875 20.8563 7.075 21 7.5 21ZM3 16.5H4.2C4.625 16.05 5.1125 15.6875 5.6625 15.4125C6.2125 15.1375 6.825 15 7.5 15C8.175 15 8.7875 15.1375 9.3375 15.4125C9.8875 15.6875 10.375 16.05 10.8 16.5H21V3H3V16.5ZM25.5 21C25.925 21 26.2812 20.8563 26.5688 20.5688C26.8563 20.2812 27 19.925 27 19.5C27 19.075 26.8563 18.7188 26.5688 18.4312C26.2812 18.1437 25.925 18 25.5 18C25.075 18 24.7188 18.1437 24.4312 18.4312C24.1437 18.7188 24 19.075 24 19.5C24 19.925 24.1437 20.2812 24.4312 20.5688C24.7188 20.8563 25.075 21 25.5 21ZM24 13.5H30.375L27 9H24V13.5Z" fill="#755B00" /></svg>
            </div>
            <h3 className="text-text-primary font-bold font-display text-[13px] mb-2">
              Segar dari Oven
            </h3>
            <p className="text-text-secondary text-[13px] leading-relaxed">
              Produk dimasak di hari yang sama.
            </p>
          </div>
          {/* Card 2 - Rasa Konsisten */}
          <div className="bg-bg-cream border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="text-primary mb-3">
              <svg width="24" height="32" viewBox="0 0 24 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.5125 17.55L9.825 13.275L6.375 10.5H10.65L12 6.3L13.35 10.5H17.625L14.1375 13.275L15.45 17.55L12 14.8875L8.5125 17.55ZM3 31.5V19.9125C2.05 18.8625 1.3125 17.6625 0.7875 16.3125C0.2625 14.9625 0 13.525 0 12C0 8.65 1.1625 5.8125 3.4875 3.4875C5.8125 1.1625 8.65 0 12 0C15.35 0 18.1875 1.1625 20.5125 3.4875C22.8375 5.8125 24 8.65 24 12C24 13.525 23.7375 14.9625 23.2125 16.3125C22.6875 17.6625 21.95 18.8625 21 19.9125V31.5L12 28.5L3 31.5ZM12 21C14.5 21 16.625 20.125 18.375 18.375C20.125 16.625 21 14.5 21 12C21 9.5 20.125 7.375 18.375 5.625C16.625 3.875 14.5 3 12 3C9.5 3 7.375 3.875 5.625 5.625C3.875 7.375 3 9.5 3 12C3 14.5 3.875 16.625 5.625 18.375C7.375 20.125 9.5 21 12 21ZM6 27.0375L12 25.5L18 27.0375V22.3875C17.125 22.8875 16.1812 23.2812 15.1687 23.5688C14.1562 23.8563 13.1 24 12 24C10.9 24 9.84375 23.8563 8.83125 23.5688C7.81875 23.2812 6.875 22.8875 6 22.3875V27.0375Z" fill="#755B00" /></svg>
            </div>
            <h3 className="text-text-primary font-bold font-display text-[13px] mb-2">
              Rasa Konsisten
            </h3>
            <p className="text-text-secondary text-[13px] leading-relaxed">
              Bahan produk segar, pilihan dan asli untuk menjamin keamanan konsumen.
            </p>
          </div>
          {/* Card 3 - Awet 3 Hari */}
          <div className="bg-bg-cream border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="text-primary mb-3">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.95 22.05L22.05 19.95L16.5 14.4V7.5H13.5V15.6L19.95 22.05ZM15 30C12.925 30 10.975 29.6063 9.15 28.8188C7.325 28.0312 5.7375 26.9625 4.3875 25.6125C3.0375 24.2625 1.96875 22.675 1.18125 20.85C0.39375 19.025 0 17.075 0 15C0 12.925 0.39375 10.975 1.18125 9.15C1.96875 7.325 3.0375 5.7375 4.3875 4.3875C5.7375 3.0375 7.325 1.96875 9.15 1.18125C10.975 0.39375 12.925 0 15 0C17.075 0 19.025 0.39375 20.85 1.18125C22.675 1.96875 24.2625 3.0375 25.6125 4.3875C26.9625 5.7375 28.0312 7.325 28.8188 9.15C29.6063 10.975 30 12.925 30 15C30 17.075 29.6063 19.025 28.8188 20.85C28.0312 22.675 26.9625 24.2625 25.6125 25.6125C24.2625 26.9625 22.675 28.0312 20.85 28.8188C19.025 29.6063 17.075 30 15 30ZM15 27C18.325 27 21.1562 25.8312 23.4937 23.4937C25.8312 21.1562 27 18.325 27 15C27 11.675 25.8312 8.84375 23.4937 6.50625C21.1562 4.16875 18.325 3 15 3C11.675 3 8.84375 4.16875 6.50625 6.50625C4.16875 8.84375 3 11.675 3 15C3 18.325 4.16875 21.1562 6.50625 23.4937C8.84375 25.8312 11.675 27 15 27Z" fill="#755B00" /></svg>
            </div>
            <h3 className="text-text-primary font-bold font-display text-[13px] mb-2">
              Awet 3 Hari Suhu Ruang
            </h3>
            <p className="text-text-secondary text-[13px] leading-relaxed">
              Bukti produk dibuat tanpa bahan pengawet.
            </p>
          </div>
        </div>
      </section>

      {/* ==============================
          FRESHNESS INDICATOR BAR
         ============================== */}
      <section className="px-4 sm:px-10 py-4 max-w-[900px] mx-auto">
        <div className="bg-bg-cream border border-border-light rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-primary flex-shrink-0" />
            <span className="text-text-primary text-[13px] font-semibold font-display">
              Bolu dimasak dimulai dari pukul 05.00 Pagi
            </span>
          </div>
          <Link to="/katalog">
            <Button className="!bg-primary !text-white !rounded-lg !shadow-sm">
              Cek Katalog
            </Button>
          </Link>
        </div>
      </section>

      {/* ==============================
          GALLERY: Process Gallery
          4 product photos in a row
         ============================== */}
      <section className="px-4 sm:px-10 py-8 max-w-full mx-auto pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          <div className="aspect-[4/3] overflow-hidden border border-border-lighter">
            <img src="/assets/6.png" alt="Bolu coklat" className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[4/3] overflow-hidden border border-border-lighter">
            <img src="/assets/1.jpg" alt="Bolu kemasan" className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[4/3] overflow-hidden border border-border-lighter">
            <img src="/assets/4.jpg" alt="Bolu proses" className="w-full h-full object-cover" />
          </div>
          <div className="aspect-[4/3] rounded-xl overflow-hidden border border-border-lighter">
            <img src="/assets/7.png" alt="Bolu pandan" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

    </div>
  )
}
