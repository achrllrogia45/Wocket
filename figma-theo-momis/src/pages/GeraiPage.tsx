/**
 * GERAI — Figma frame 1:727 (1920 × 2244).
 * Hero with "Nongkrong / Mau di mana hari ini?" then a blush section with
 * "Cari Gerai yang Paling Dekat, / Yuk!.", body copy, Cimahi/Bandung pills
 * and a store map image.
 */
export default function GeraiPage() {
  return (
    <div className="page bg-beranda" data-od-id="page-gerai">
      {/* ============ HERO ============ */}
      <section
        className="relative h-[clamp(440px,53vw,1020px)] min-h-[440px] overflow-hidden"
        data-od-id="gerai-hero"
      >
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="/images/gerai-hero.png"
          alt="Suasana gerai Momis Bakery"
          loading="eager"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="relative z-10 h-full flex items-end px-[clamp(20px,6.25vw,120px)] pb-[clamp(40px,8vw,120px)]">
          <h1 className="leading-[1.1]">
            <span className="font-script text-[clamp(56px,6.7vw,128px)] text-navy [text-shadow:2px_4px_10px_rgba(0,0,0,0.45),0_4px_4px_rgba(0,0,0,0.25)]">
              Nongkrong{" "}
            </span>
            <br />
            <span className="font-body font-bold text-[clamp(40px,3.4vw,64px)] text-white [text-shadow:2px_4px_10px_rgba(0,0,0,0.47)]">
              Mau{" "}
            </span>
            <span className="font-body font-bold text-[clamp(40px,3.4vw,64px)] text-white [text-shadow:2px_4px_10px_rgba(0,0,0,0.47)]">
              di mana hari ini?
            </span>
          </h1>
        </div>
        <span className="deco-side" aria-hidden="true" />
      </section>

      {/* ============ LOCATION / BLUSH SECTION ============ */}
      <section className="bg-blush" data-od-id="gerai-locate">
        <div className="grid grid-cols-[minmax(320px,6fr)_minmax(280px,5fr)] gap-[clamp(28px,5vw,90px)] items-center max-w-[1920px] mx-auto px-[clamp(20px,6.25vw,120px)] py-[clamp(56px,8vw,130px)] max-[820px]:grid-cols-1">
          <div className="gerai-locate__copy">
            <p className="font-body font-bold text-[clamp(28px,2.2vw,40px)] leading-[1.15] text-ink">
              Cari Gerai yang Paling Dekat,
            </p>
            <p className="font-script text-[clamp(56px,5vw,96px)] leading-[0.95] text-navy mt-2">
              Yuk!.
            </p>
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
            <div className="flex flex-wrap gap-4 mt-7" aria-label="Pilih kota">
              <span className="font-pill text-[32px] leading-none text-beranda px-6 py-3 rounded-[51.5px] whitespace-nowrap bg-[radial-gradient(218.9%_136.42%_at_37.77%_124.42%,#243e70_100%)]">
                Cimahi
              </span>
              <span className="font-pill text-[32px] leading-none text-beranda px-6 py-3 rounded-[51.5px] whitespace-nowrap bg-navy">
                Bandung
              </span>
            </div>
          </div>
          <img
            className="w-[min(100%,751px)] justify-self-center rounded-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.18)] max-[820px]:-order-1"
            src="/images/gerai-map.png"
            alt="Peta lokasi gerai Momis Bakery"
          />
        </div>
      </section>
    </div>
  );
}
