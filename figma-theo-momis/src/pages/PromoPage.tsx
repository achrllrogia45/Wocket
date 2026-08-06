import "./PromoPage.css";

/**
 * PROMO — Figma frame 1:746 (1920 × 6057).
 * Hero with "Mulai dari Sini / Lagi Hemat?" then four stacked promo bands
 * alternating blush / navy / blush / cocoa, each with a headline, body copy,
 * and a promo poster image.
 */
export default function PromoPage() {
  return (
    <div className="page page--promo" data-od-id="page-promo">
      {/* ============ HERO ============ */}
      <section className="promo-hero" data-od-id="promo-hero">
        <img
          className="promo-hero__photo"
          src="/images/promo-hero.jpg"
          alt="Promo Momis Bakery"
          loading="eager"
        />
        <div className="promo-hero__overlay" aria-hidden="true" />
        <div className="promo-hero__content">
          <h1 className="promo-hero__title">
            <span className="promo-hero__serif">Mulai dari</span>{" "}
            <span className="promo-hero__script">Sini</span>{" "}
            <span className="promo-hero__serif">Lagi</span>{" "}
            <span className="promo-hero__script">Hemat?</span>
          </h1>
        </div>
        <span className="deco-side" aria-hidden="true" />
      </section>

      {/* ============ PROMO BANDS ============ */}
      <section className="promo-bands" data-od-id="promo-bands">
        {/* Band 1 — blush */}
        <article className="promo-band promo-band--blush" data-od-id="promo-band-promo-umum">
          <div className="promo-band__copy">
            <h2 className="promo-band__title">Jangan Lewatkan Promo Spesial dari </h2>
            <p className="promo-band__script">Momis...</p>
            <p className="promo-band__body">
              Momis Bakery selalu menghadirkan berbagai promo menarik yang bisa
              kamu nikmati setiap periode. Mulai dari paket hemat, diskon
              spesial, hingga penawaran eksklusif untuk menu favorit.
              <br />
              Setiap promo dirancang supaya kamu bisa menikmati roti, kue, dan
              berbagai pilihan menu dengan harga yang lebih bersahabat, tanpa
              mengurangi kualitas maupun cita rasa.
              <br />
              <br />
              Promo kami terus diperbarui secara berkala, jadi selalu ada
              kesempatan baru untuk menikmati produk favorit dengan penawaran
              terbaik. Cocok buat camilan sehari-hari, teman ngopi, ataupun
              oleh-oleh untuk keluarga dan teman.
              <br />
              Yuk, cek promo terbaru dari Momis Bakery dan jangan sampai
              kelewatan. Nikmati momen jajan yang lebih hemat dengan rasa yang
              tetap istimewa.
            </p>
          </div>
          <img
            className="promo-band__poster"
            src="/images/promo-double.png"
            alt="Promo tanggal kembar"
          />
        </article>

        {/* Band 2 — navy */}
        <article className="promo-band promo-band--navy" data-od-id="promo-band-promo-manis">
          <div className="promo-band__copy">
            <h2 className="promo-band__title">Promo Manis yang Sayang Dilewatkan</h2>
            <p className="promo-band__body">
              yang bikin momen jajan jadi makin menyenangkan. Mulai dari diskon
              spesial, paket hemat, sampai penawaran terbatas yang sayang kalau
              dilewatkan.
              <br />
              <br />
              Setiap promo kami hadir dengan pilihan roti dan kue favorit yang
              siap menemani berbagai momen, mulai dari sarapan, teman ngopi,
              hingga camilan sore bersama keluarga atau teman.
              <br />
              <br />
              Jangan lupa cek promo terbaru secara berkala, ya! Siapa tahu menu
              favoritmu lagi dapat harga spesial.
            </p>
          </div>
          <img
            className="promo-band__poster"
            src="/images/promo-double.png"
            alt="Promo manis"
          />
        </article>

        {/* Band 3 — blush, image left */}
        <article className="promo-band promo-band--blush promo-band--flip" data-od-id="promo-band-dago">
          <div className="promo-band__copy">
            <h2 className="promo-band__title">Cabang Baru, Promo Baru!</h2>
            <p className="promo-band__body">
              Ada kabar seru buat kamu! Momis Bakery resmi hadir di Dago dengan
              berbagai promo spesial yang siap bikin pengalaman pertama kamu
              jadi lebih berkesan.
              <br />
              <br />
              Nikmati penawaran menarik, mulai dari paket hemat hingga promo
              beli lebih untung yang cuma bisa kamu dapatkan selama periode
              Grand Opening.
              <br />
              <br />
              Yuk, ajak keluarga, teman, atau pasangan buat mampir dan rasakan
              langsung aneka roti dan kue favorit Momis Bakery. Jangan sampai
              kelewatan kesempatan spesial ini!
            </p>
          </div>
          <img
            className="promo-band__poster"
            src="/images/promo-dago.png"
            alt="Grand opening Dago"
          />
        </article>

        {/* Band 4 — navy, image left */}
        <article className="promo-band promo-band--navy promo-band--flip" data-od-id="promo-band-cerita">
          <div className="promo-band__copy">
            <h2 className="promo-band__title">Setiap Gigitan Punya Cerita.</h2>
            <p className="promo-band__body">
              Setiap roti di Momis Bakery dibuat dengan bahan pilihan dan
              diproses dengan penuh perhatian, menghadirkan rasa yang selalu
              bikin ingin kembali lagi.
              <br />
              <br />
              Dari roti manis, roti gurih, hingga camilan favorit, semuanya
              siap menemani berbagai momen, baik saat bekerja, berkumpul
              bersama keluarga, maupun sekadar menikmati waktu santai.
              <br />
              <br />
              Temukan menu yang paling cocok dengan seleramu, lalu biarkan
              setiap gigitan menghadirkan cerita manis yang nggak terlupakan.
            </p>
          </div>
          <img
            className="promo-band__poster"
            src="/images/promo-paket.png"
            alt="Paket Cerita Rasa Momis"
          />
        </article>

        {/* Band 5 — cocoa, image left */}
        <article className="promo-band promo-band--cocoa promo-band--flip" data-od-id="promo-band-cibiru">
          <div className="promo-band__copy">
            <h2 className="promo-band__title">Cibiru, Kami Datang!&nbsp;</h2>
            <p className="promo-band__body">
              Momis Bakery kini hadir lebih dekat untuk kamu yang berada di
              kawasan Cibiru. Dalam rangka Grand Opening, kami menghadirkan
              berbagai promo spesial yang siap membuat momen belanja jadi lebih
              hemat dan menyenangkan.
              <br />
              <br />
              Mulai dari paket favorit, promo beli lebih untung, hingga
              penawaran menarik lainnya, semuanya bisa kamu nikmati selama
              periode Grand Opening. Ini saat yang tepat untuk mencoba aneka
              roti dan kue favorit dengan harga yang lebih bersahabat.
              <br />
              <br />
              Yuk, ajak keluarga, teman, atau orang tersayang untuk mampir ke
              Momis Bakery Cibiru. Jangan sampai kelewatan promo spesialnya,
              karena momen ini cuma datang sekali!
            </p>
          </div>
          <img
            className="promo-band__poster"
            src="/images/promo-cibiru.png"
            alt="Grand opening Cibiru"
          />
        </article>
      </section>
    </div>
  );
}
