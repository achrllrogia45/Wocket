import { Link } from "react-router-dom";

/**
 * Momis Bakery logo — the rounded grey "oval" with the logo image,
 * matching the Figma HEADER mask-group exactly.
 */
export default function Logo({ size = 164 }: { size?: number }) {
  return (
    <Link
      to="/"
      className="relative block shrink-0"
      style={{ width: size, height: size }}
      aria-label="Momis Bakery — Beranda"
    >
      <span
        className="absolute inset-0 block bg-grey rounded-t-full"
        style={{ width: size, height: size }}
      />
      <img
        className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full object-cover"
        src="/images/logo-header.png"
        alt=""
        style={{ width: size * 0.56, height: size * 0.56 }}
        loading="eager"
      />
    </Link>
  );
}
