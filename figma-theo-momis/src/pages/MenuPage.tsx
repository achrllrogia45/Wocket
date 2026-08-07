/**
 * MENU — Figma frame 1:696 (1920 × 2217).
 * Hero photo with navy overlay and "Pilih Moodmumu hari ini" headline,
 * then a pink section with product image, "Kenalan Yuk dengan / Momis..."
 * heading and the Terlaris / Semua Produk filter pills.
 */
export default function MenuPage() {
  return (
    <div className="page bg-beranda" data-od-id="page-menu">
      {/* ============ HERO ============ */}
      <section
        className="relative h-[clamp(420px,57vw,1099px)] min-h-[420px] overflow-hidden"
        data-od-id="menu-hero"
      >
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="/images/menu-hero.png"
          alt="Produk roti dan pastry Momis Bakery"
          loading="eager"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="relative z-10 h-full flex items-center px-[clamp(20px,6.25vw,120px)]">
          <h1 className="leading-[1.1]">
            <span className="font-body font-bold text-[clamp(40px,3.4vw,64px)] text-white [text-shadow:2px_4px_4px_rgba(0,0,0,0.45)]">
              Pilih
            </span>{" "}
            <span className="font-script text-[clamp(56px,6.7vw,128px)] text-accent [text-shadow:2px_4px_4px_rgba(0,0,0,0.45)]">
              Moodmumu
            </span>
            <br />
            <span className="font-body font-bold text-[clamp(40px,3.4vw,64px)] text-white [text-shadow:2px_4px_4px_rgba(0,0,0,0.45)]">
              hari ini
            </span>
          </h1>
        </div>
        <span className="deco-side" aria-hidden="true" />
      </section>

      {/* ============ PRODUCT / PINK SECTION ============ */}
      <section className="relative bg-blush overflow-hidden" data-od-id="menu-products">
        <img
          className="absolute inset-0 w-full h-full object-cover opacity-[0.14]"
          src="/images/home-bg.png"
          alt=""
          aria-hidden="true"
        />
        <div className="relative z-10 grid grid-cols-[minmax(280px,5fr)_minmax(300px,6fr)] gap-[clamp(24px,5vw,80px)] items-center max-w-[1920px] mx-auto px-[clamp(20px,6.25vw,120px)] py-[clamp(48px,7vw,110px)] max-[820px]:grid-cols-1">
          <div className="flex flex-col gap-[clamp(24px,3vw,40px)]">
            <div>
              <p className="font-body font-bold text-[clamp(28px,2.2vw,40px)] leading-[1.15] text-ink">
                Kenalan Yuk dengan{" "}
              </p>
              <p className="font-script text-[clamp(56px,5vw,96px)] leading-[0.95] text-navy mt-2">
                Momis...
              </p>
            </div>
            <div className="flex flex-wrap gap-4 items-center" aria-label="Filter menu">
              <span className="font-pill text-[32px] leading-none text-beranda px-6 py-3 rounded-[51.5px] whitespace-nowrap bg-[radial-gradient(218.9%_136.42%_at_37.77%_124.42%,#243e70_100%)]">
                Terlaris
              </span>
              <span className="font-pill text-[32px] leading-none text-beranda px-6 py-3 rounded-[51.5px] whitespace-nowrap bg-navy">
                Semua Produk
              </span>
            </div>
          </div>
          <img
            className="justify-self-center w-[min(100%,865px)] rounded-[12px]"
            src="/images/menu-layer.png"
            alt="Produk unggulan Momis Bakery"
          />
        </div>
      </section>
    </div>
  );
}
