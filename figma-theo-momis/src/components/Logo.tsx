import { Link } from "react-router-dom";
import "./Logo.css";

/**
 * Momis Bakery logo — the rounded grey "oval" with the logo image,
 * matching the Figma HEADER mask-group exactly.
 */
export default function Logo({ size = 164 }: { size?: number }) {
  return (
    <Link to="/" className="logo" style={{ width: size, height: size }} aria-label="Momis Bakery — Beranda">
      <span className="logo__oval" style={{ width: size, height: size }} />
      <img
        className="logo__img"
        src="/images/logo-header.png"
        alt=""
        style={{ width: size * 0.56, height: size * 0.56 }}
        loading="eager"
      />
    </Link>
  );
}
