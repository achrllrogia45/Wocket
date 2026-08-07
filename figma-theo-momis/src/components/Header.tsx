import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import { NAV_LINKS } from "../data/site";

/**
 * HEADER — Figma component.
 * A 236px-tall header: navy bar (117px) sits below a white band that
 * contains the grey oval logo, with the 32px Do Hyeon nav links in white.
 * Reused on every page via Layout.
 */
export default function Header() {
  return (
    <header
      className="relative w-full h-[236px] bg-white overflow-hidden max-[680px]:h-auto max-[680px]:py-3"
      data-od-id="site-header"
    >
      <div className="absolute left-0 right-0 top-[117px] h-[117px] bg-navy max-[680px]:top-0 max-[680px]:h-full" />
      <div className="relative z-10 flex items-center gap-[clamp(24px,8vw,160px)] h-full px-[clamp(20px,6.25vw,120px)] max-[680px]:flex-col max-[680px]:gap-3 max-[680px]:px-4 max-[680px]:py-3">
        <Logo size={164} />
        <nav
          className="flex items-center gap-[clamp(16px,3vw,60px)] ml-auto max-[900px]:gap-[12px] max-[680px]:flex-wrap max-[680px]:justify-center max-[680px]:ml-0"
          aria-label="Navigasi utama"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive
                  ? "font-display text-[26px] leading-none text-beranda px-1 py-2 border-b-[3px] border-accent transition-colors duration-200 max-[900px]:text-[22px] max-[680px]:text-[20px]"
                  : "font-display text-[26px] leading-none text-beranda px-1 py-2 border-b-[3px] border-transparent hover:border-accent transition-colors duration-200 max-[900px]:text-[22px] max-[680px]:text-[20px]"
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
