import "./HomePage.css";

/**
 * HOME — Figma frame 1:680 (1920 × 2843).
 * Hero photo with a navy gradient overlay + script headings, then a pink
 * (#F4D7D7) intro section ("Kenalan Yuk dengan" / "Momis...") with body copy.
 */
export default function HomePage() {
  return (
    <div className="page page--home" data-od-id="page-home">
      {/* ============ HERO ============ */}
      <section className="home-hero" data-od-id="home-hero">
        <img
          className="home-hero__photo"
          src="/images/home-hero.jpg"
          alt="Suasana roti dan pastry Momis Bakery"
          loading="eager"
        />
        <div className="home-hero__overlay" aria-hidden="true" />
        <div className="home-hero__content">
          <h1 className="home-hero__title">
            <span className="home-hero__line">
              <span className="t-serif">Datang Buat </span>
              <span className="t-script">Roti</span>
            </span>
            <span className="home-hero__line">
              <span className="t-serif">Pulang Bawa </span>
              <span className="t-script">Cerita..</span>
            </span>
          </h1>
        </div>
        <img
          className="home-hero__layer"
          src="/images/home-layer.png"
          alt=""
          aria-hidden="true"
        />
        <span className="deco-side" aria-hidden="true" />
      </section>

      {/* ============ INTRO / PINK SECTION ============ */}
      <section className="home-intro" data-od-id="home-intro">
        <img
          className="home-intro__bg"
          src="/images/home-bg.jpg"
          alt=""
          aria-hidden="true"
        />
        <div className="home-intro__inner">
          <p className="home-intro__kicker">
            Kenalan Yuk dengan{" "}
          </p>
          <p className="home-intro__script">Momis...</p>
          <p className="home-intro__body">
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
