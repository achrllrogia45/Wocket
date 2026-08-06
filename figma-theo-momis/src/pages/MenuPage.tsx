import "./MenuPage.css";

/**
 * MENU — Figma frame 1:696 (1920 × 2217).
 * Hero photo with navy overlay and "Pilih Moodmumu hari ini" headline,
 * then a pink section with product image, "Kenalan Yuk dengan / Momis..."
 * heading and the Terlaris / Semua Produk filter pills.
 */
export default function MenuPage() {
  return (
    <div className="page page--menu" data-od-id="page-menu">
      {/* ============ HERO ============ */}
      <section className="menu-hero" data-od-id="menu-hero">
        <img
          className="menu-hero__photo"
          src="/images/menu-hero.jpg"
          alt="Produk roti dan pastry Momis Bakery"
          loading="eager"
        />
        <div className="menu-hero__overlay" aria-hidden="true" />
        <div className="menu-hero__content">
          <h1 className="menu-hero__title">
            <span className="menu-hero__serif">Pilih</span>{" "}
            <span className="menu-hero__script">Moodmumu</span>
            <br />
            <span className="menu-hero__serif">hari ini</span>
          </h1>
        </div>
        <span className="deco-side" aria-hidden="true" />
      </section>

      {/* ============ PRODUCT / PINK SECTION ============ */}
      <section className="menu-products" data-od-id="menu-products">
        <img className="menu-products__bg" src="/images/home-bg.jpg" alt="" aria-hidden="true" />
        <div className="menu-products__inner">
          <div className="menu-products__text">
            <p className="menu-products__kicker">Kenalan Yuk dengan </p>
            <p className="menu-products__script">Momis...</p>
          </div>
          <div className="menu-products__filters" aria-label="Filter menu">
            <span className="menu-pill menu-pill--soft">Terlaris</span>
            <span className="menu-pill menu-pill--solid">Semua Produk</span>
          </div>
          <img
            className="menu-products__image"
            src="/images/menu-layer.png"
            alt="Produk unggulan Momis Bakery"
          />
        </div>
      </section>
    </div>
  );
}
