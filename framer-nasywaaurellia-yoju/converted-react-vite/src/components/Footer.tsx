import { Link } from 'react-router-dom';
import './Footer.css';

const footerLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'Tentang Kami' },
  { to: '/location', label: 'Lokasi' },
  { to: '/contact', label: 'Kontak' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Top Section */}
        <div className="footer-top">
          <div className="footer-brand">
            <Link to="/">
              <img
                src="/assets/images/D64BeGcoqlCC4sNAGt2LjOomdOY.png"
                alt="Yoju Cold-Pressed"
                width={80}
                height={80}
              />
            </Link>
          </div>

          <h2 className="footer-heading">
            Pastikan untuk mengikuti Instagram kami agar Anda tidak ketinggalan info terbaru!
          </h2>

          <form className="footer-form">
            <label className="footer-input-wrapper">
              <input
                type="email"
                required
                placeholder="@yoju.id"
                className="footer-input"
              />
            </label>
          </form>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          {/* Left: Opening hours card */}
          <div className="footer-hours-card">
            <div className="footer-hours-left">
              <div className="footer-hours-top">
                <Link to="/" className="footer-logo-small">
                  <img
                    src="/assets/images/D64BeGcoqlCC4sNAGt2LjOomdOY.png"
                    alt="Logo"
                    width={40}
                    height={40}
                  />
                </Link>
              </div>
              <div className="footer-hours-center">
                <h3 className="footer-hours-title">Jam buka</h3>
                <div className="footer-hours-text">
                  <p className="hours-label" style={{ color: 'var(--color-text-burnt-orange)' }}>PJV</p>
                  <p className="hours-value">Senin-minggu: 10:00 am - 22:00 pm</p>
                </div>
                <div className="footer-hours-text">
                  <p className="hours-label" style={{ color: 'var(--color-text-burnt-orange)' }}>Rumah Produksi</p>
                  <p className="hours-value">Senin-Sabtu: 8:00 am to 17:00 pm</p>
                </div>
              </div>
            </div>
            <div className="footer-map">
              <img
                src="/assets/images/rrgMPA8vqPG1yQNY3JL16Z2YIGI.svg"
                alt="Map Image"
                width={180}
                height={207}
              />
            </div>
          </div>

          {/* Right: Nav links card */}
          <div className="footer-nav-card">
            <div className="footer-nav-list">
              <div className="footer-nav-column">
                {footerLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="footer-nav-link"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="footer-social">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Social Link"
              >
                <img src="/assets/images/fhVxD9BmsIRZsfnNYBYnCzZ0.svg" alt="Facebook" width={24} height={24} />
              </a>
              <a
                href="https://www.instagram.com/yoju.id?igsh=Y2VrY2w0MjN3YzJo"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Social Link"
              >
                <img src="/assets/images/1ZkY5htCSL7YRZWfzv701c3SZbI.svg" alt="Instagram" width={24} height={24} />
              </a>
              <a
                href="https://api.whatsapp.com/message/HZI7KXGQJIGZH1?autoload=1&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Social Link"
              >
                <img src="/assets/images/JfIXh4nx16gIkBjh37b4jZ1MndQ.png" alt="WhatsApp" width={24} height={24} />
              </a>
              <a
                href="https://tr.ee/B4mIDSgTzM"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Social Link"
              >
                <img src="/assets/images/ZJNdgVjhwtKXeudMNWUqoQyneQ.png" alt="Social Link" width={22} height={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
