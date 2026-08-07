/**
 * HOME — Figma frame 1:680 (1920 × 2843).
 * Hero photo with a navy gradient overlay + script headings, then a pink
 * (#F4D7D7) intro section ("Kenalan Yuk dengan" / "Momis...") with body copy.
 */
export default function HomePage() {
  return (
    <div className="page bg-beranda" data-od-id="page-home">
      {/* ============ HERO ============ */}
      <section
        className="relative h-[clamp(480px,62vw,1188px)] min-h-[480px] overflow-hidden"
        data-od-id="home-hero"
      >
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="/images/home-hero.png"
          alt="Suasana roti dan pastry Momis Bakery"
          loading="eager"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="relative z-10 h-full flex items-end justify-end px-[clamp(20px,6.25vw,120px)] pb-[clamp(40px,8vw,120px)]">
          <h1 className="flex flex-col gap-2">
            <span className="block">
              <span className="font-body font-bold text-[clamp(40px,5vw,96px)] text-white [text-shadow:2px_4px_4px_rgba(0,0,0,0.45)] leading-[1.1]">
                Datang Buat{" "}
              </span>
              <span className="font-script text-[clamp(54px,6.7vw,128px)] text-accent [text-shadow:2px_4px_4px_rgba(0,0,0,0.45)] leading-[1.05]">
                Roti
              </span>
            </span>
            <span className="block">
              <span className="font-body font-bold text-[clamp(40px,5vw,96px)] text-white [text-shadow:2px_4px_4px_rgba(0,0,0,0.45)] leading-[1.1]">
                Pulang Bawa{" "}
              </span>
              <span className="font-script text-[clamp(54px,6.7vw,128px)] text-accent [text-shadow:2px_4px_4px_rgba(0,0,0,0.45)] leading-[1.05]">
                Cerita..
              </span>
            </span>
          </h1>
        </div>
        <img
          className="absolute left-[clamp(-40px,4vw,80px)] bottom-0 w-[clamp(220px,42vw,760px)] z-[1] pointer-events-none"
          src="/images/home-layer.png"
          alt=""
          aria-hidden="true"
        />
        <span className="deco-side" aria-hidden="true" />
      </section>

      {/* ============ INTRO / PINK SECTION ============ */}
      <section className="relative bg-blush overflow-hidden" data-od-id="home-intro">
        <img
          className="absolute inset-0 w-full h-full object-cover opacity-[0.14]"
          src="/images/home-bg.png"
          alt=""
          aria-hidden="true"
        />
        <div className="relative z-10 grid grid-cols-[minmax(260px,5fr)_minmax(280px,6fr)] gap-[clamp(32px,6vw,110px)] items-start max-w-[1920px] mx-auto px-[clamp(20px,6.25vw,120px)] py-[clamp(56px,9vw,150px)] max-[760px]:grid-cols-1 max-[760px]:gap-6">
          <p className="font-body font-bold text-[clamp(28px,2.2vw,40px)] leading-[1.15] text-ink">
            Kenalan Yuk dengan{" "}
          </p>
          <p className="font-script text-[clamp(56px,5vw,96px)] leading-[0.95] text-navy mt-2">
            Momis...
          </p>
          <p className="font-body text-[clamp(16px,1.05vw,20px)] leading-[1.6] text-ink max-w-[700px]">
            Momis hadir untuk menghadirkan aneka roti, kue, dan pastry
            berkualitas dengan cita rasa yang lezat.
            <br />
            <br />
            Setiap produk dibuat menggunakan bahan pilihan dan diproses dengan
            penuh perhatian agar setiap gigitan memberikan pengalaman yang
            istimewa.
            <br />
            Kami percaya bahwa momen sederhana akan terasa lebih bermakna ketika
            ditemani hidangan yang dibuat dengan sepenuh hati.
          </p>
        </div>
      </section>
    </div>
  );
}
