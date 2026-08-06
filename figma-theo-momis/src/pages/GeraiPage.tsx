import "./GeraiPage.css";

/**
 * GERAI — Figma frame 1:727 (1920 × 2244).
 * Hero with "Nongkrong / Mau di mana hari ini?" then a blush section with
 * "Cari Gerai yang Paling Dekat, / Yuk!.", body copy, Cimahi/Bandung pills
 * and a store map image.
 */
export default function GeraiPage() {
  return (
    <div className="page page--gerai" data-od-id="page-gerai">
      {/* ============ HERO ============ */}
      <section className="gerai-hero" data-od-id="gerai-hero">
        <img
          className="gerai-hero__photo"
          src="/images/gerai-hero.jpg"
          alt="Suasana gerai Momis Bakery"
          loading="eager"
        />
        <div className="gerai-hero__overlay" aria-hidden="true" />
        <div className="gerai-hero__content">
          <h1 className="gerai-hero__title">
            <span className="gerai-hero__script">Nongkrong </span>
            <br />
            <span className="gerai-hero__serif">Mau </span>
            <span className="gerai-hero__serif">di mana hari ini?</span>
          </h1>
        </div>
        <span className="deco-side" aria-hidden="true" />
      </section>

      {/* ============ LOCATION / BLUSH SECTION ============ */}
      <section className="gerai-locate" data-od-id="gerai-locate">
        <div className="gerai-locate__inner">
          <div className="gerai-locate__copy">
            <p className="gerai-locate__kicker">Cari Gerai yang Paling Dekat,</p>
            <p className="gerai-locate__script">Yuk!.</p>
            <p className="gerai-locate__body">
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
            <div className="gerai-locate__pills" aria-label="Pilih kota">
              <span className="gerai-pill gerai-pill--soft">Cimahi</span>
              <span className="gerai-pill gerai-pill--solid">Bandung</span>
            </div>
          </div>
          <img
            className="gerai-locate__map"
            src="/images/gerai-map.png"
            alt="Peta lokasi gerai Momis Bakery"
          />
        </div>
      </section>
    </div>
  );
}
