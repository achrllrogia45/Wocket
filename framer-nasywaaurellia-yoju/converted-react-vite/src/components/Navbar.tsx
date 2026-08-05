import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const navLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'Tentang Kami' },
  { to: '/location', label: 'Lokasi' },
  { to: '/contact', label: 'Kontak' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-left">
            <Link to="/" className="navbar-brand">
              <img
                src="/assets/images/D64BeGcoqlCC4sNAGt2LjOomdOY.png"
                alt="Yoju Cold-Pressed"
                width={40}
                height={40}
              />
            </Link>
          </div>
          <div className="navbar-right">
            <div className="navbar-desktop-links">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`navbar-link ${location.pathname === link.to ? 'active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <button
              className="navbar-menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className={`menu-line ${menuOpen ? 'open' : ''}`} />
              <span className={`menu-line ${menuOpen ? 'open' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`navbar-overlay ${menuOpen ? 'visible' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <div className="navbar-overlay-content" onClick={(e) => e.stopPropagation()}>
          <div className="overlay-nav-links">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`overlay-nav-link ${location.pathname === link.to ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="overlay-social">
            <a href="https://www.instagram.com/yoju.id" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <img src="/assets/images/1ZkY5htCSL7YRZWfzv701c3SZbI.svg" alt="Instagram" width={24} height={24} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <img src="/assets/images/fhVxD9BmsIRZsfnNYBYnCzZ0.svg" alt="Facebook" width={24} height={24} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
