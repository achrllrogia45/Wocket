import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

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
      <nav className="fixed top-0 left-0 right-0 z-[100] py-[16px]">
        <div className="max-w-[1360px] mx-auto px-[30px] flex items-center justify-between min-h-[64px]">
          <div className="flex items-center">
            <Link to="/">
              <img
                src="/assets/images/D64BeGcoqlCC4sNAGt2LjOomdOY.png"
                alt="Yoju Cold-Pressed"
                width={40}
                height={40}
                className="block w-[64px] h-[64px] object-contain"
              />
            </Link>
          </div>
          <div className="flex items-center gap-[16px]">
            <div className="hidden items-center gap-[10px] min-[810px]:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] leading-[24px] p-[8px_20px] rounded-[100px] transition-colors duration-200 ease-[ease] ${
                    location.pathname === link.to
                      ? 'bg-[#fee473] text-[#5a0808]'
                      : 'text-white hover:bg-[rgba(255,255,255,0.2)]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <button
              className="flex flex-col gap-[6px] p-[12px] bg-transparent rounded-[12px] cursor-pointer border-none items-center justify-center w-[44px] h-[44px] min-[810px]:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className={`block w-[22px] h-[3px] bg-white rounded-[2px] transition-transform duration-200 ease-[ease] ${menuOpen ? 'translate-y-[4.5px] rotate-45' : ''}`} />
              <span className={`block w-[22px] h-[3px] bg-white rounded-[2px] transition-transform duration-200 ease-[ease] ${menuOpen ? '-translate-y-[4.5px] -rotate-45' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`fixed inset-0 bg-[rgba(255,140,0,0.5)] z-[99] transition-opacity duration-300 ease-[ease] ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setMenuOpen(false)}
      >
        <div
          className="absolute top-[96px] left-[24px] right-[24px] bg-[#f8f1cb] rounded-[16px] p-[32px_24px] flex flex-col gap-[32px] max-h-[calc(100vh_-_120px)] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col gap-[16px]">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`font-['BDO_Grotesk_Variable',sans-serif] text-[20px] font-[1000] py-[8px] border-b border-[rgba(90,8,8,0.1)] transition-colors duration-200 ease-[ease] ${
                  location.pathname === link.to
                    ? 'text-[#ff5a00]'
                    : 'text-[#5a0808] hover:text-[#ff5a00]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex gap-[16px] justify-center">
            <a href="https://www.instagram.com/yoju.id" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex items-center justify-center w-[40px] h-[40px] rounded-full bg-[#ffbf00] transition-colors duration-200 ease-[ease] hover:bg-[#ffa200]">
              <img src="/assets/images/1ZkY5htCSL7YRZWfzv701c3SZbI.svg" alt="Instagram" width={24} height={24} className="w-[20px] h-[20px]" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex items-center justify-center w-[40px] h-[40px] rounded-full bg-[#ffbf00] transition-colors duration-200 ease-[ease] hover:bg-[#ffa200]">
              <img src="/assets/images/fhVxD9BmsIRZsfnNYBYnCzZ0.svg" alt="Facebook" width={24} height={24} className="w-[20px] h-[20px]" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
