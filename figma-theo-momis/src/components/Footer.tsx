import { FOOTER } from "../data/site";
import "./Footer.css";

/**
 * FOOTER — Figma "Footer / Big / 4" component.
 * Navy block with the logo, a links column (Syarat & Ketentuan,
 * Kebijakan Privasi, FAQ), and a contact column (address, phone,
 * copyright). Reused on every page via Layout.
 */
export default function Footer() {
  return (
    <footer className="footer" data-od-id="site-footer">
      <div className="footer__inner">
        <img className="footer__logo" src="/images/logo-footer.png" alt="Momis Bakery" />
        <ul className="footer__links">
          {FOOTER.links.map((link) => (
            <li key={link}>
              <a href="#" className="footer__link">
                {link}
              </a>
            </li>
          ))}
        </ul>
        <div className="footer__contact">
          <p className="footer__address">{FOOTER.address}</p>
          <p className="footer__phone">{FOOTER.phoneDisplay}</p>
          <p className="footer__copyright">{FOOTER.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
