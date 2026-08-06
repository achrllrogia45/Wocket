export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <>
      <section className="bg-[#ffbf00] pt-[131px] max-[640px]:pt-[100px]">
        <img
          src="/assets/images/Z0B2txGuCfZa5xrL88O012h5C4.jpeg"
          alt="Yoju Contact"
          className="block w-full h-[1080px] object-cover max-[640px]:h-[520px]"
        />
      </section>

      {/* Info section: cream rounded-50 form container + contact info cards (matches framer/raw/contact) */}
      <section className="flex w-full flex-col items-center gap-[60px] bg-[#ffbf00] px-[30px] py-[60px] max-[640px]:px-[20px] max-[640px]:py-[40px]">
        {/* Cream form card */}
        <form
          className="relative w-full max-w-[1320px] overflow-hidden rounded-[50px] bg-[#f8f1cb] p-[60px] max-[640px]:p-[40px_20px]"
          onSubmit={handleSubmit}
        >
          {/* Flanking decor icons — matches framer-yuttly left/right 50x50 at ±70px */}
          <div className="pointer-events-none absolute left-0 top-0 -translate-x-[70px]">
            <img src="/assets/images/5c8KXL893QSjw7fBMju1yg59ac.svg" alt="" width={50} height={50} className="h-[50px] w-[50px]" />
          </div>
          <div className="pointer-events-none absolute bottom-0 right-0 translate-x-[70px]">
            <img src="/assets/images/NFCeCkj6iEm3ekgWOvO3ONf6EQ.svg" alt="" width={50} height={50} className="h-[50px] w-[50px]" />
          </div>

          <h1 className="mb-[30px] text-center font-['Poppins',sans-serif] text-[80px] font-bold leading-[80px] text-[#5a0808] max-[1200px]:text-[56px] max-[1200px]:leading-[62px] max-[640px]:text-[40px] max-[640px]:leading-[48px]">
            Yuk, hubungi yoju
          </h1>

          <div className="flex flex-col gap-[30px]">
            <div className="grid grid-cols-2 gap-[20px] max-[640px]:grid-cols-1">
              <label className="flex flex-col items-start gap-[10px]">
                <span className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#7b3a38]">
                  Nama lengkap*
                </span>
                <input
                  type="text"
                  placeholder="Masukkan nama lengkap Anda"
                  className="w-full rounded-[10px] border border-[rgba(90,8,8,0.25)] bg-white p-[10px_20px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] text-[#5a0808] outline-none focus:border-[#5a0808]"
                  required
                />
              </label>
              <label className="flex flex-col items-start gap-[10px]">
                <span className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#7b3a38]">
                  Alamat email
                </span>
                <input
                  type="email"
                  placeholder="hello@yojuid.com"
                  className="w-full rounded-[10px] border border-[rgba(90,8,8,0.25)] bg-white p-[10px_20px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] text-[#5a0808] outline-none focus:border-[#5a0808]"
                />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-[20px] max-[640px]:grid-cols-1">
              <label className="flex flex-col items-start gap-[10px]">
                <span className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#7b3a38]">
                  Nomor telepon*
                </span>
                <input
                  type="tel"
                  placeholder="Nomor telepon Anda"
                  className="w-full rounded-[10px] border border-[rgba(90,8,8,0.25)] bg-white p-[10px_20px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] text-[#5a0808] outline-none focus:border-[#5a0808]"
                  required
                />
              </label>
              <label className="flex flex-col items-start gap-[10px]">
                <span className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#7b3a38]">
                  Subjek*
                </span>
                <input
                  type="text"
                  placeholder="Ada yang bisa kami bantu?"
                  className="w-full rounded-[10px] border border-[rgba(90,8,8,0.25)] bg-white p-[10px_20px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] text-[#5a0808] outline-none focus:border-[#5a0808]"
                  required
                />
              </label>
            </div>

            <label className="flex w-full flex-col items-start gap-[10px]">
              <span className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#7b3a38]">
                Pesan
              </span>
              <textarea
                placeholder="Tulis pesan Anda di sini..."
                rows={5}
                className="w-full resize-y rounded-[10px] border border-[rgba(90,8,8,0.25)] bg-white p-[10px_20px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] text-[#5a0808] outline-none focus:border-[#5a0808] min-h-[150px]"
              />
            </label>

            {/* Button — yellow pill with 1px red border + flanking decor, matches raw framer-cN2GK */}
            <div className="flex w-full items-center justify-center pt-[10px]">
              <button
                type="submit"
                className="relative flex items-center justify-center rounded-[100px] border-[1px] border-[#5a0808] bg-[#fee473] p-[16px_30px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] leading-[24px] text-[#5a0808] opacity-70"
              >
                <div className="pointer-events-none absolute left-0 top-0 -translate-x-[70px]">
                  <img src="/assets/images/5c8KXL893QSjw7fBMju1yg59ac.svg" alt="" width={50} height={50} className="h-[50px] w-[50px]" />
                </div>
                <span>Send message</span>
                <div className="pointer-events-none absolute right-0 top-0 translate-x-[70px]">
                  <img src="/assets/images/NFCeCkj6iEm3ekgWOvO3ONf6EQ.svg" alt="" width={50} height={50} className="h-[50px] w-[50px]" />
                </div>
              </button>
            </div>
          </div>
        </form>

        {/* Contact info cards — 4-col centered grid, icons in yellow bordered circles (matches raw 1swuzqu) */}
        <div className="grid w-full max-w-[1320px] grid-cols-4 justify-items-center gap-[40px] max-[1200px]:grid-cols-2 max-[640px]:grid-cols-1 max-[640px]:gap-[30px]">
          {/* WhatsApp */}
          <div className="flex flex-row items-center gap-[16px]">
            <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center overflow-hidden rounded-[100px] border-[1px] border-[#5a0808] bg-[#fee473]">
              <img src="/assets/images/15SXN1RPk8YzEvVif7hT1UbigQ.svg" alt="" width={24} height={24} className="block shrink-0" />
            </div>
            <div className="flex flex-col items-start gap-[4px]">
              <h2 className="font-['Neuton',serif] text-[24px] font-normal leading-[31.2px] text-[#5a0808]">
                whatsapp
              </h2>
              <a href="tel:+6287839541682" className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#5a0808] no-underline">
                +62 878 3954 1682
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-row items-center gap-[16px]">
            <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center overflow-hidden rounded-[100px] border-[1px] border-[#5a0808] bg-[#fee473]">
              <img src="/assets/images/UonNDMdwajuLkpDAl8Rw4Qs1MSs.svg" alt="" width={24} height={24} className="block shrink-0" />
            </div>
            <div className="flex flex-col items-start gap-[4px]">
              <h2 className="font-['Neuton',serif] text-[24px] font-normal leading-[31.2px] text-[#5a0808]">
                Email
              </h2>
              <a href="mailto:hello@yojuid.com" className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#5a0808] no-underline">
                hello@yojuid.com
              </a>
            </div>
          </div>

          {/* Ikuti kami */}
          <div className="flex flex-row items-center gap-[16px]">
            <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center overflow-hidden rounded-[100px] border-[1px] border-[#5a0808] bg-[#fee473]">
              <img src="/assets/images/YBfgh7HASs9UF3JEup8M2Ypd5E.svg" alt="" width={24} height={24} className="block shrink-0" />
            </div>
            <div className="flex flex-col items-start gap-[4px]">
              <h2 className="font-['Neuton',serif] text-[24px] font-normal leading-[31.2px] text-[#5a0808]">
                ikuti kami
              </h2>
              <div className="mt-[4px] flex flex-row items-center gap-[16px]">
                <a href="https://www.instagram.com/yoju.id" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex items-center justify-center">
                  <img src="/assets/images/h0Fvbb10eZio1fiWTlxlNXm0Xqg.svg" alt="" width={24} height={24} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex items-center justify-center">
                  <img src="/assets/images/3YENohxXEqqU4F4K2RWfIgBTe8.svg" alt="" width={24} height={24} />
                </a>
                <a href="https://tr.ee/B4mIDSgTzM" target="_blank" rel="noopener noreferrer" aria-label="Social" className="flex items-center justify-center">
                  <img src="/assets/images/tRNgxcsfKLDeWH6aM9fdiOWSfV8.svg" alt="" width={26} height={26} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
