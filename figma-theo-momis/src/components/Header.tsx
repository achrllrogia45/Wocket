import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import { NAV_LINKS } from "../data/site";
import "./Header.css";

/**
 * HEADER — Figma component.
 * A 236px-tall header: navy bar (117px) sits below a white band that
 * contains the grey oval logo, with the 32px Do Hyeon nav links in white.
 * Reused on every page via Layout.
 */
export default function Header() {
  return (
    <header className="header" data-od-id="site-header">
      <div className="header__bar" />
      <div className="header__band">
        <Logo size={164} />
        <nav className="header__nav" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? "header__link is-active" : "header__link")}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
