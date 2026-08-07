import { CONTACT } from "../data/site";

/**
 * KONTAK — Figma frame 1:783 (1920 × 2509).
 * Hero with "Satu Klik Menuju / Momis Bakery", then a blush section with
 * "Cari Gerai yang Paling Dekat," body copy and an "Informasi Kontak" card
 * with location / phone / WhatsApp rows.
 */
export default function KontakPage() {
  return (
    <div className="page bg-beranda" data-od-id="page-kontak">
      {/* ============ HERO ============ */}
      <section
        className="relative h-[clamp(440px,56vw,1080px)] min-h-[440px] overflow-hidden"
        data-od-id="kontak-hero"
      >
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="/images/kontak-hero.png"
          alt="Suasana Momis Bakery"
          loading="eager"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="relative z-10 h-full flex items-end px-[clamp(20px,6.25vw,120px)] pb-[clamp(40px,8vw,120px)]">
          <h1 className="leading-[1.1]">
            <span className="font-body font-bold text-[clamp(40px,3.4vw,64px)] text-white [text-shadow:2px_4px_10px_rgba(0,0,0,0.47)]">Satu Klik Menuju </span>
            <br />
            <span className="font-script text-[clamp(56px,6.7vw,128px)] text-accent [text-shadow:2px_4px_10px_rgba(0,0,0,0.47)]">Momis Bakery</span>
          </h1>
        </div>
        <span className="deco-side" aria-hidden="true" />
      </section>

      {/* ============ INFO / BLUSH SECTION ============ */}
      <section className="bg-blush" data-od-id="kontak-info">
        <div className="grid grid-cols-[minmax(320px,6fr)_minmax(300px,5fr)] gap-[clamp(28px,5vw,90px)] items-start max-w-[1920px] mx-auto px-[clamp(20px,6.25vw,120px)] py-[clamp(56px,8vw,130px)] max-[820px]:grid-cols-1">
          <div>
            <p className="font-body font-bold text-[clamp(28px,2.2vw,40px)] leading-[1.15] text-ink">Cari Gerai yang Paling Dekat,</p>
            <p className="font-body text-[clamp(16px,1.05vw,20px)] leading-[1.6] text-ink mt-[22px] max-w-[760px]">
              Nggak perlu bingung mau nongkrong atau cari camilan enak di mana.
              Momis Bakery sudah hadir di berbagai lokasi supaya kamu bisa
              menikmati roti favorit dengan lebih mudah.
              <br />
              <br />
              Mau buat ngopi santai, ketemu teman, atau beli oleh-oleh? Semua
              gerai Momis Bakery siap menyambutmu dengan aneka roti, kue,
              minuman, dan promo yang nggak kalah menarik.
              <br />
              <br />
              Pilih cabang yang paling dekat, ajak orang tersayang, dan rasakan
              sendiri hangatnya momen bersama Momis Bakery.
            </p>
          </div>

          <aside
            className="bg-blush border-[1px] border-[rgba(0,0,0,0.08)] shadow-[-16px_16px_21.7px_1px_rgba(0,0,0,0.25)] rounded-[16px] p-[clamp(24px,3vw,40px)]"
            data-od-id="kontak-card"
          >
            <h2 className="font-body font-bold text-[clamp(28px,2.2vw,40px)] leading-[1.15] text-ink mb-6">Informasi Kontak</h2>
            <ul className="list-none flex flex-col gap-5">
              <li className="flex items-center gap-4">
                <img
                  className="w-[clamp(36px,4vw,64px)] h-auto shrink-0"
                  src="/images/icon-location.png"
                  alt=""
                  aria-hidden="true"
                />
                <span className="font-body font-bold text-[clamp(14px,0.95vw,18px)] leading-[1.5] text-ink">{CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-4">
                <img
                  className="w-[clamp(36px,4vw,64px)] h-auto shrink-0"
                  src="/images/icon-phone.png"
                  alt=""
                  aria-hidden="true"
                />
                <span className="font-body font-bold text-[clamp(14px,0.95vw,18px)] leading-[1.5] text-ink">{CONTACT.phone}</span>
              </li>
              <li className="flex items-center gap-4">
                <img
                  className="w-[clamp(36px,4vw,64px)] h-auto shrink-0"
                  src="/images/icon-whatsapp.png"
                  alt=""
                  aria-hidden="true"
                />
                <span className="font-body font-bold text-[clamp(14px,0.95vw,18px)] leading-[1.5] text-ink">{CONTACT.whatsapp}</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </div>
  );
}
