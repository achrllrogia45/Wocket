import React from 'react'
import { Button } from './Button'

interface ProfilePageProps {
  onPageChange?: (page: string) => void
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onPageChange }) => {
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
            <span className="text-primary text-xs font-bold uppercase tracking-[0.13em] font-body block mb-4">
              Sejak 2012
            </span>

            {/* Main heading */}
            <h1 className="text-text-primary text-4xl sm:text-[36px] font-bold font-display leading-[1.47] mb-6">
              Dari Dapur Kecil Menjadi  12 Cabang
            </h1>

            {/* Quote */}
            <p className="text-text-secondary italic text-lg leading-[1.6] font-body">
              "Saya menyukai bolu pisang dan istri saya memiliki bakat disana sehingga saya membantu membuka toko berkat masakan istri saya ."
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
                  <span className="text-primary text-2xl font-bold font-display block leading-tight">5+</span>
                  <span className="text-text-muted text-[13px] font-semibold font-body mt-1 block tracking-wide">Macam-macam Bolu</span>
                </div>
                <div className="border-l border-border-light pl-8">
                  <span className="text-primary text-2xl font-bold font-display block leading-tight">12+</span>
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

          {/* Bottom-Right: "Bahan Akan Selalu Alami" overlay card */}
          <div className="lg:col-span-8 bg-[#FF8667]/30 border border-border-lighter rounded-2xl p-8 sm:p-10 flex items-center gap-8">
            {/* Star icon */}
            <div className="flex-shrink-0">
              <svg width="33" height="33" viewBox="0 0 33 33" fill="none">
                <path d="M16.5 0L20.4 12.6L33 16.5L20.4 20.4L16.5 33L12.6 20.4L0 16.5L12.6 12.6L16.5 0Z" fill="currentColor" className="text-primary" />
              </svg>
            </div>
            <div>
              <h3 className="text-text-primary font-bold font-display text-[32px] mb-2">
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
            <h2 className="text-text-primary text-3xl sm:text-[34px] font-bold font-display leading-tight">
              Kenali Pemiliknya
            </h2>
            {/* Name */}
            <span className="text-text-secondary text-sm font-semibold font-body">
              Pak Faisal Syukur
            </span>
            {/* Bio */}
            <p className="text-text-secondary text-sm sm:text-[15px] leading-relaxed">
              Nama Bu Wita merupakan nama istrinya yang memiliki bakat dalam memasak kue. Dulunya Pak Faisal menginginkan Bolu Pisang, namun penjual bolu pisang sangatlah langka sehingga mereka berinisiatif mengambil peluang itu dan berbisnis dari langkah kecil, yaitu mejualnya perpotong di warung-warung.{' '}
            </p>
            {/* Verification badges */}
            <div className="flex flex-col gap-3 mt-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                  <img src="/assets/check.svg" alt="" className="w-3 h-3" />
                </span>
                <span className="text-text-primary text-sm font-semibold font-body">Terverifikasi halal</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
                  <img src="/assets/leaf.svg" alt="" className="w-3 h-3" />
                </span>
                <span className="text-text-primary text-sm font-semibold font-body">Sudah berizin usaha P-IRT</span>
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
          <h2 className="text-text-primary text-2xl sm:text-3xl font-bold font-display text-center mb-2">
            Jaminan Kualitas
          </h2>
          <div className="w-16 h-1 bg-primary rounded-full" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 - Segar dari Oven */}
          <div className="bg-bg-cream border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="text-primary mb-3">
              <img src="/assets/carbox.svg" alt="carbox" className="w-8 h-8" />
            </div>
            <h3 className="text-text-primary font-bold font-display text-sm mb-2">
              Segar dari Oven
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              Produk dimasak di hari yang sama.
            </p>
          </div>
          {/* Card 2 - Rasa Konsisten */}
          <div className="bg-bg-cream border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="text-primary mb-3">
              <img src="/assets/startach.svg" alt="startach" className="w-8 h-8" />
            </div>
            <h3 className="text-text-primary font-bold font-display text-sm mb-2">
              Rasa Konsisten
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              Bahan produk segar, pilihan dan asli untuk menjamin keamanan konsumen.
            </p>
          </div>
          {/* Card 3 - Awet 3 Hari */}
          <div className="bg-bg-cream border border-border-light rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="text-primary mb-3">
              <img src="/assets/time.svg" alt="time" className="w-8 h-8" />
            </div>
            <h3 className="text-text-primary font-bold font-display text-sm mb-2">
              Awet 3 Hari Suhu Ruang
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed">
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
            <span className="text-text-primary text-sm font-semibold font-body">
              Bolu dimasak dimulai dari pukul 05.00 Pagi
            </span>
          </div>
          {onPageChange && (
            <Button onClick={() => onPageChange('katalog')} className="!bg-primary !text-white !rounded-lg !shadow-sm">
              Cek Katalog
            </Button>
          )}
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
