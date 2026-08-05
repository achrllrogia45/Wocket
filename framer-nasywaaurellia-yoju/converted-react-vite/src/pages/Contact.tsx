import './Contact.css';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <section className="ct-hero">
        <img
          src="/assets/images/Z0B2txGuCfZa5xrL88O012h5C4.jpeg"
          alt="Yoju Contact"
          className="ct-hero-img"
        />
      </section>

      <section className="ct-info">
        <h1 className="ct-title">Yuk, hubungi yoju</h1>

        <form className="ct-form" onSubmit={handleSubmit}>
          <div className="ct-form-row">
            <label className="ct-field">
              <span className="ct-label">Nama lengkap*</span>
              <input type="text" className="ct-input" required />
            </label>
            <label className="ct-field">
              <span className="ct-label">Alamat email</span>
              <input type="email" className="ct-input" />
            </label>
          </div>
          <div className="ct-form-row">
            <label className="ct-field">
              <span className="ct-label">Nomor telepon*</span>
              <input type="tel" className="ct-input" required />
            </label>
            <label className="ct-field">
              <span className="ct-label">Subjek*</span>
              <input type="text" className="ct-input" required />
            </label>
          </div>
          <div className="ct-form-row">
            <label className="ct-field ct-field-full">
              <span className="ct-label">Pesan</span>
              <textarea className="ct-input ct-textarea" placeholder="Tulis pesan Anda di sini..." rows={5} />
            </label>
          </div>
          <button type="submit" className="ct-submit">
            Send message
          </button>
        </form>
      </section>

      <section className="ct-contact-cards">
        <div className="ct-card">
          <img src="/assets/images/15SXN1RPk8YzEvVif7hT1UbigQ.svg" alt="" width={24} height={24} className="ct-card-icon" />
          <div className="ct-card-content">
            <h2 className="ct-card-title">whatsapp</h2>
            <a href="tel:+6287839541682" className="ct-card-value">
              +62 878 3954 1682
            </a>
          </div>
        </div>

        <div className="ct-card">
          <img src="/assets/images/UonNDMdwajuLkpDAl8Rw4Qs1MSs.svg" alt="" width={24} height={24} className="ct-card-icon" />
          <div className="ct-card-content">
            <h2 className="ct-card-title">Email</h2>
            <a href="mailto:hello@yojuid.com" className="ct-card-value">
              hello@yojuid.com
            </a>
          </div>
        </div>

        <div className="ct-card">
          <img src="/assets/images/YBfgh7HASs9UF3JEup8M2Ypd5E.svg" alt="" width={64} height={64} className="ct-card-icon" />
          <div className="ct-card-content">
            <h2 className="ct-card-title">ikuti kami</h2>
            <div className="ct-card-socials">
              <a href="https://www.instagram.com/yoju.id" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <img src="/assets/images/h0Fvbb10eZio1fiWTlxlNXm0Xqg.svg" alt="" width={24} height={24} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <img src="/assets/images/3YENohxXEqqU4F4K2RWfIgBTe8.svg" alt="" width={24} height={24} />
              </a>
              <a href="https://tr.ee/B4mIDSgTzM" target="_blank" rel="noopener noreferrer" aria-label="Social">
                <img src="/assets/images/tRNgxcsfKLDeWH6aM9fdiOWSfV8.svg" alt="" width={26} height={26} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
