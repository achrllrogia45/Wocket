import { CONTACT } from "../data/site";
import "./KontakPage.css";

/**
 * KONTAK — Figma frame 1:783 (1920 × 2509).
 * Hero with "Satu Klik Menuju / Momis Bakery", then a blush section with
 * "Cari Gerai yang Paling Dekat," body copy and an "Informasi Kontak" card
 * with location / phone / WhatsApp rows.
 */
export default function KontakPage() {
  return (
    <div className="page page--kontak" data-od-id="page-kontak">
      {/* ============ HERO ============ */}
      <section className="kontak-hero" data-od-id="kontak-hero">
        <img
          className="kontak-hero__photo"
          src="/images/kontak-hero.jpg"
          alt="Suasana Momis Bakery"
          loading="eager"
        />
        <div className="kontak-hero__overlay" aria-hidden="true" />
        <div className="kontak-hero__content">
          <h1 className="kontak-hero__title">
            <span className="kontak-hero__serif">Satu Klik Menuju </span>
            <br />
            <span className="kontak-hero__script">Momis Bakery</span>
          </h1>
        </div>
        <span className="deco-side" aria-hidden="true" />
      </section>

      {/* ============ INFO / BLUSH SECTION ============ */}
      <section className="kontak-info" data-od-id="kontak-info">
        <div className="kontak-info__inner">
          <div className="kontak-info__copy">
            <p className="kontak-info__kicker">Cari Gerai yang Paling Dekat,</p>
            <p className="kontak-info__body">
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

          <aside className="kontak-card" data-od-id="kontak-card">
            <h2 className="kontak-card__title">Informasi Kontak</h2>
            <ul className="kontak-card__rows">
              <li className="kontak-card__row">
                <img
                  className="kontak-card__icon"
                  src="/images/icon-location.png"
                  alt=""
                  aria-hidden="true"
                />
                <span className="kontak-card__text">{CONTACT.address}</span>
              </li>
              <li className="kontak-card__row">
                <img
                  className="kontak-card__icon"
                  src="/images/icon-phone.png"
                  alt=""
                  aria-hidden="true"
                />
                <span className="kontak-card__text">{CONTACT.phone}</span>
              </li>
              <li className="kontak-card__row">
                <img
                  className="kontak-card__icon"
                  src="/images/icon-whatsapp.png"
                  alt=""
                  aria-hidden="true"
                />
                <span className="kontak-card__text">{CONTACT.whatsapp}</span>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </div>
  );
}
