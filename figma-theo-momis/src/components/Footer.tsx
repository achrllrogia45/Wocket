import { FOOTER } from "../data/site";

/**
 * FOOTER — Figma "Footer / Big / 4" component.
 * Navy block with the logo, a links column (Syarat & Ketentuan,
 * Kebijakan Privasi, FAQ), and a contact column (address, phone,
 * copyright). Reused on every page via Layout.
 */
export default function Footer() {
  return (
    <footer className="w-full bg-navy text-white" data-od-id="site-footer">
      <div className="flex items-start gap-[clamp(32px,5vw,87px)] max-w-[1920px] mx-auto px-[clamp(24px,6vw,115px)] py-[45px] max-[820px]:flex-col max-[820px]:gap-[28px] max-[820px]:px-6 max-[820px]:py-10">
        <img
          className="w-[clamp(96px,8vw,146px)] h-auto shrink-0"
          src="/images/logo-footer.png"
          alt="Momis Bakery"
        />
        <ul className="flex flex-col gap-[16.7px] pt-[2px] list-none">
          {FOOTER.links.map((link) => (
            <li key={link}>
              <a
                href="#"
                className="font-body text-[20px] leading-[1.25] text-white hover:text-accent transition-colors duration-200"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-[16.7px] pt-[2px] min-w-0">
          <p className="font-body text-[20px] leading-[1.45] text-white max-w-[560px]">
            {FOOTER.address}
          </p>
          <p className="font-body text-[20px] leading-[1.25] text-white underline underline-offset-4">
            {FOOTER.phoneDisplay}
          </p>
          <p className="font-body text-[16px] font-bold leading-[1.25] text-white mt-2">
            {FOOTER.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
