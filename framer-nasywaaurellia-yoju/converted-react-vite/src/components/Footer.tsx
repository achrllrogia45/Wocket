import { Link } from 'react-router-dom';

const footerLinks = [
  { to: '/', label: 'Beranda' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'Tentang Kami' },
  { to: '/location', label: 'Lokasi' },
  { to: '/contact', label: 'Kontak' },
];

export default function Footer() {
  return (
    <footer className="bg-[#fffbed] border-t-[1px] border-t-[#5a0808] p-[60px_24px_40px]">
      <div className="mx-auto max-w-[1200px]">
        {/* Top Section */}
        <div className="flex flex-col items-center gap-[24px] mb-[48px] text-center">
          <div>
            <Link to="/">
              <img
                src="/assets/images/D64BeGcoqlCC4sNAGt2LjOomdOY.png"
                alt="Yoju Cold-Pressed"
                width={80}
                height={80}
                className="w-[80px] h-[80px] object-contain"
              />
            </Link>
          </div>

          <h2 className="font-['Neuton',serif] text-[30px] font-normal text-[#5a0808] max-w-[500px] leading-[33px]">
            Pastikan untuk mengikuti Instagram kami agar Anda tidak ketinggalan info terbaru!
          </h2>

          <form className="w-full max-w-[400px]">
            <label className="block">
              <input
                type="email"
                required
                placeholder="@yoju.id"
                className="w-full p-[14px_24px] border-[1px] border-[#5a0808] rounded-[100px] bg-transparent font-['Neuton',serif] text-[16px] text-[#5a0808] outline-none transition-[border-color] duration-200 placeholder:text-[#5a0808] placeholder:opacity-60 focus:border-[#ff6600]"
              />
            </label>
          </form>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 gap-[24px] min-[810px]:grid-cols-2">
          {/* Left: Opening hours card */}
          <div className="flex flex-row items-center justify-start gap-[56px] p-[40px] rounded-[50px] border-[1px] border-[#ffa600] bg-[#fff79c] overflow-hidden">
            <div className="flex-[1.5_0_0] flex flex-col justify-between items-start gap-[26px]">
              <div className="flex items-center gap-[12px]">
                <Link to="/">
                  <img
                    src="/assets/images/D64BeGcoqlCC4sNAGt2LjOomdOY.png"
                    alt="Logo"
                    width={40}
                    height={40}
                    className="w-[40px] h-[40px] object-contain"
                  />
                </Link>
              </div>
              <div className="flex flex-col gap-[26px]">
                <h3 className="font-['Neuton',serif] text-[24px] font-normal leading-[31.2px] text-[#ff6600]">Jam buka</h3>
                <div className="flex flex-col gap-[2px]">
                  <p className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#ff5900]">PJV</p>
                  <p className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#ff5900]">Senin-minggu: 10:00 am - 22:00 pm</p>
                </div>
                <div className="flex flex-col gap-[2px]">
                  <p className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#ff5900]">Rumah Produksi</p>
                  <p className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#ff5900]">Senin-Sabtu: 8:00 am to 17:00 pm</p>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src="/assets/images/rrgMPA8vqPG1yQNY3JL16Z2YIGI.svg"
                alt="Map Image"
                width={180}
                height={207}
                className="max-w-[180px] h-auto object-contain"
              />
            </div>
          </div>

          {/* Right: Nav links card */}
          <div className="border-[1px] border-[#5a0808] bg-[#ffa600] rounded-[16px] p-[24px] flex flex-col gap-[24px]">
            <div className="flex">
              <div className="flex flex-col gap-[12px]">
                {footerLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] leading-[24px] text-[#5a0808] no-underline transition-colors duration-200 hover:text-[#ff6600]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-[12px] flex-wrap">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[40px] h-[40px] rounded-full bg-transparent transition-colors duration-200 hover:bg-[rgba(255,166,0,0.2)]"
                aria-label="Social Link"
              >
                <img src="/assets/images/fhVxD9BmsIRZsfnNYBYnCzZ0.svg" alt="Facebook" width={24} height={24} className="w-[22px] h-[22px] object-contain" />
              </a>
              <a
                href="https://www.instagram.com/yoju.id?igsh=Y2VrY2w0MjN3YzJo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[40px] h-[40px] rounded-full bg-transparent transition-colors duration-200 hover:bg-[rgba(255,166,0,0.2)]"
                aria-label="Social Link"
              >
                <img src="/assets/images/1ZkY5htCSL7YRZWfzv701c3SZbI.svg" alt="Instagram" width={24} height={24} className="w-[22px] h-[22px] object-contain" />
              </a>
              <a
                href="https://api.whatsapp.com/message/HZI7KXGQJIGZH1?autoload=1&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[40px] h-[40px] rounded-full bg-transparent transition-colors duration-200 hover:bg-[rgba(255,166,0,0.2)]"
                aria-label="Social Link"
              >
                <img src="/assets/images/JfIXh4nx16gIkBjh37b4jZ1MndQ.png" alt="WhatsApp" width={24} height={24} className="w-[22px] h-[22px] object-contain" />
              </a>
              <a
                href="https://tr.ee/B4mIDSgTzM"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-[40px] h-[40px] rounded-full bg-transparent transition-colors duration-200 hover:bg-[rgba(255,166,0,0.2)]"
                aria-label="Social Link"
              >
                <img src="/assets/images/ZJNdgVjhwtKXeudMNWUqoQyneQ.png" alt="Social Link" width={22} height={24} className="w-[22px] h-[22px] object-contain" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
