import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-container">
          <div className="hero-image-wrapper">
            <img
              src="/assets/images/SkpAqpFdfMKTJZCkWYsehMd0.png"
              alt="Yoju Cold-Pressed"
              className="hero-image"
            />
          </div>
        </div>
      </section>

      <section className="about-section">
        <Link to="/menu" className="menu-cta">
          <div className="cta-left">
            <img src="/assets/images/5c8KXL893QSjw7fBMju1yg59ac.svg" alt="Decor" width={39} height={39} />
          </div>
          <div className="cta-content">
            <span className="cta-text-default">Lihat semua menu</span>
            <span className="cta-text-hover">Lihat semua menu</span>
          </div>
          <div className="cta-right">
            <img src="/assets/images/NFCeCkj6iEm3ekgWOvO3ONf6EQ.svg" alt="Decor" width={46} height={50} />
          </div>
        </Link>

        <div className="about-content">
          <p className="about-description">
            Yoju Cold-Pressed hadir sebagai pilihan terbaik untuk nutrisi harianmu karena dibuat murni dari 100% buah dan sayur segar pilihan tanpa tambahan air, gula tebu, maupun pemanis buatan. Dengan teknologi cold-pressed yang memproses buah tanpa suhu panas, seluruh kandungan vitamin, enzim, dan nutrisi alami tetap terjaga utuh sempurna. Kami juga berkomitmen penuh untuk tidak menggunakan bahan pengawet apa pun dan selalu memproduksinya secara segar setiap hari demi memastikan kualitas terbaik langsung sampai ke tanganmu.
          </p>
        </div>
      </section>
    </>
  );
}
