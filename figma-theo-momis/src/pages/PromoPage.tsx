/**
 * PROMO — Figma frame 1:746 (1920 × 6057).
 * Hero with "Mulai dari Sini / Lagi Hemat?" then four stacked promo bands
 * alternating blush / navy / blush / cocoa, each with a headline, body copy,
 * and a promo poster image.
 */
export default function PromoPage() {
  return (
    <div className="page bg-white" data-od-id="page-promo">
      {/* ============ HERO ============ */}
      <section
        className="relative h-[clamp(440px,54vw,1037px)] min-h-[440px] overflow-hidden"
        data-od-id="promo-hero"
      >
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="/images/promo-hero.png"
          alt="Promo Momis Bakery"
          loading="eager"
        />
        <div className="hero-overlay" aria-hidden="true" />
        <div className="relative z-10 h-full flex items-end justify-end px-[clamp(20px,6.25vw,120px)] pb-[clamp(40px,8vw,120px)]">
          <h1 className="leading-[1.12]">
            <span className="font-body font-bold text-[clamp(40px,5vw,96px)] text-white [text-shadow:2px_4px_10px_rgba(0,0,0,0.45)]">
              Mulai dari
            </span>{" "}
            <span className="font-script text-[clamp(56px,6.7vw,128px)] text-accent [text-shadow:2px_4px_10px_rgba(0,0,0,0.45)]">
              Sini
            </span>{" "}
            <span className="font-body font-bold text-[clamp(40px,5vw,96px)] text-white [text-shadow:2px_4px_10px_rgba(0,0,0,0.45)]">
              Lagi
            </span>{" "}
            <span className="font-script text-[clamp(56px,6.7vw,128px)] text-accent [text-shadow:2px_4px_10px_rgba(0,0,0,0.45)]">
              Hemat?
            </span>
          </h1>
        </div>
        <span className="deco-side" aria-hidden="true" />
      </section>

      {/* ============ PROMO BANDS ============ */}
      <section data-od-id="promo-bands">
        {/* Band 1 — blush */}
        <article
          className="grid grid-cols-[minmax(320px,5fr)_minmax(260px,4fr)] gap-[clamp(28px,5vw,90px)] items-center max-w-[1920px] mx-auto px-[clamp(20px,6.25vw,120px)] py-[clamp(56px,8vw,130px)] max-[820px]:grid-cols-1 bg-blush"
          data-od-id="promo-band-promo-umum"
        >
          <div>
            <h2 className="font-body font-bold text-[clamp(28px,2.2vw,40px)] leading-[1.15] text-ink">
              Jangan Lewatkan Promo Spesial dari{" "}
            </h2>
            <p className="font-script text-[clamp(56px,5vw,96px)] leading-[0.95] text-navy mt-[8px]">
              Momis...
            </p>
            <p className="font-body text-[clamp(16px,1.05vw,20px)] leading-[1.6] mt-[22px] text-ink">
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
            className="w-[min(100%,598px)] justify-self-center rounded-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.22)] max-[820px]:-order-1"
            src="/images/promo-double.png"
            alt="Promo tanggal kembar"
          />
        </article>

        {/* Band 2 — navy */}
        <article
          className="grid grid-cols-[minmax(320px,5fr)_minmax(260px,4fr)] gap-[clamp(28px,5vw,90px)] items-center max-w-[1920px] mx-auto px-[clamp(20px,6.25vw,120px)] py-[clamp(56px,8vw,130px)] max-[820px]:grid-cols-1 bg-navy"
          data-od-id="promo-band-promo-manis"
        >
          <div>
            <h2 className="font-body font-bold text-[clamp(28px,2.2vw,40px)] leading-[1.15] text-white">
              Promo Manis yang Sayang Dilewatkan
            </h2>
            <p className="font-body text-[clamp(16px,1.05vw,20px)] leading-[1.6] mt-[22px] text-white">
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
            className="w-[min(100%,598px)] justify-self-center rounded-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.22)] max-[820px]:-order-1"
            src="/images/promo-double.png"
            alt="Promo manis"
          />
        </article>

        {/* Band 3 — blush, image left */}
        <article
          className="grid grid-cols-[minmax(320px,5fr)_minmax(260px,4fr)] gap-[clamp(28px,5vw,90px)] items-center max-w-[1920px] mx-auto px-[clamp(20px,6.25vw,120px)] py-[clamp(56px,8vw,130px)] max-[820px]:grid-cols-1 bg-blush [direction:rtl] [&>*]:[direction:ltr]"
          data-od-id="promo-band-dago"
        >
          <div>
            <h2 className="font-body font-bold text-[clamp(28px,2.2vw,40px)] leading-[1.15] text-ink">
              Cabang Baru, Promo Baru!
            </h2>
            <p className="font-body text-[clamp(16px,1.05vw,20px)] leading-[1.6] mt-[22px] text-ink">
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
            className="w-[min(100%,598px)] justify-self-center rounded-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.22)] max-[820px]:-order-1"
            src="/images/promo-dago.png"
            alt="Grand opening Dago"
          />
        </article>

        {/* Band 4 — navy, image left */}
        <article
          className="grid grid-cols-[minmax(320px,5fr)_minmax(260px,4fr)] gap-[clamp(28px,5vw,90px)] items-center max-w-[1920px] mx-auto px-[clamp(20px,6.25vw,120px)] py-[clamp(56px,8vw,130px)] max-[820px]:grid-cols-1 bg-navy [direction:rtl] [&>*]:[direction:ltr]"
          data-od-id="promo-band-cerita"
        >
          <div>
            <h2 className="font-body font-bold text-[clamp(28px,2.2vw,40px)] leading-[1.15] text-white">
              Setiap Gigitan Punya Cerita.
            </h2>
            <p className="font-body text-[clamp(16px,1.05vw,20px)] leading-[1.6] mt-[22px] text-white">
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
            className="w-[min(100%,598px)] justify-self-center rounded-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.22)] max-[820px]:-order-1"
            src="/images/promo-paket.png"
            alt="Paket Cerita Rasa Momis"
          />
        </article>

        {/* Band 5 — cocoa, image left */}
        <article
          className="grid grid-cols-[minmax(320px,5fr)_minmax(260px,4fr)] gap-[clamp(28px,5vw,90px)] items-center max-w-[1920px] mx-auto px-[clamp(20px,6.25vw,120px)] py-[clamp(56px,8vw,130px)] max-[820px]:grid-cols-1 bg-cocoa [direction:rtl] [&>*]:[direction:ltr]"
          data-od-id="promo-band-cibiru"
        >
          <div>
            <h2 className="font-body font-bold text-[clamp(28px,2.2vw,40px)] leading-[1.15] text-white">
              Cibiru, Kami Datang!&nbsp;
            </h2>
            <p className="font-body text-[clamp(16px,1.05vw,20px)] leading-[1.6] mt-[22px] text-white">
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
            className="w-[min(100%,598px)] justify-self-center rounded-[16px] shadow-[0_8px_24px_rgba(0,0,0,0.22)] max-[820px]:-order-1"
            src="/images/promo-cibiru.png"
            alt="Grand opening Cibiru"
          />
        </article>
      </section>
    </div>
  );
}
