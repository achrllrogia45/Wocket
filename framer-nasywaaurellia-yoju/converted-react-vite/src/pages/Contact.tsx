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

      <section className="bg-[#f8f1cb] flex flex-col items-center p-[60px_60px_0] max-[640px]:p-[40px_20px_0]">
        <h1 className="font-['Poppins',sans-serif] text-[80px] font-bold leading-[80px] text-center text-white mb-[30px] max-[1200px]:text-[56px] max-[1200px]:leading-[62px] max-[640px]:text-[40px] max-[640px]:leading-[48px]">
          Yuk, hubungi yoju
        </h1>

        <form className="w-full max-w-[1320px] flex flex-col gap-[30px]" onSubmit={handleSubmit}>
          <div className="flex flex-row gap-[20px] max-[640px]:flex-col max-[640px]:gap-[20px]">
            <label className="flex-1 flex flex-col items-start gap-[10px]">
              <span className="font-['BDO_Grotesk_Variable','BDO_Grotesk_Variable_Placeholder',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#7b3a38] whitespace-pre-wrap">
                Nama lengkap*
              </span>
              <input
                type="text"
                className="w-full bg-white border border-[rgba(90,8,8,0.25)] rounded-[8px] p-[14px_16px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] text-[#5a0808] outline-none focus:border-[#5a0808]"
                required
              />
            </label>
            <label className="flex-1 flex flex-col items-start gap-[10px]">
              <span className="font-['BDO_Grotesk_Variable','BDO_Grotesk_Variable_Placeholder',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#7b3a38] whitespace-pre-wrap">
                Alamat email
              </span>
              <input
                type="email"
                className="w-full bg-white border border-[rgba(90,8,8,0.25)] rounded-[8px] p-[14px_16px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] text-[#5a0808] outline-none focus:border-[#5a0808]"
              />
            </label>
          </div>
          <div className="flex flex-row gap-[20px] max-[640px]:flex-col max-[640px]:gap-[20px]">
            <label className="flex-1 flex flex-col items-start gap-[10px]">
              <span className="font-['BDO_Grotesk_Variable','BDO_Grotesk_Variable_Placeholder',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#7b3a38] whitespace-pre-wrap">
                Nomor telepon*
              </span>
              <input
                type="tel"
                className="w-full bg-white border border-[rgba(90,8,8,0.25)] rounded-[8px] p-[14px_16px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] text-[#5a0808] outline-none focus:border-[#5a0808]"
                required
              />
            </label>
            <label className="flex-1 flex flex-col items-start gap-[10px]">
              <span className="font-['BDO_Grotesk_Variable','BDO_Grotesk_Variable_Placeholder',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#7b3a38] whitespace-pre-wrap">
                Subjek*
              </span>
              <input
                type="text"
                className="w-full bg-white border border-[rgba(90,8,8,0.25)] rounded-[8px] p-[14px_16px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] text-[#5a0808] outline-none focus:border-[#5a0808]"
                required
              />
            </label>
          </div>
          <div className="flex flex-row gap-[20px] max-[640px]:flex-col max-[640px]:gap-[20px]">
            <label className="flex-1 flex flex-col items-start gap-[10px] shrink-0 w-full">
              <span className="font-['BDO_Grotesk_Variable','BDO_Grotesk_Variable_Placeholder',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#7b3a38] whitespace-pre-wrap">
                Pesan
              </span>
              <textarea
                className="w-full bg-white border border-[rgba(90,8,8,0.25)] rounded-[8px] p-[14px_16px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] text-[#5a0808] outline-none focus:border-[#5a0808] resize-y min-h-[150px]"
                placeholder="Tulis pesan Anda di sini..."
                rows={5}
              />
            </label>
          </div>
          <button
            type="submit"
            className="self-start flex items-center justify-center bg-[#fee473] rounded-[100px] p-[16px_30px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] leading-[24px] text-[#5a0808] border-none cursor-pointer opacity-70"
          >
            Send message
          </button>
        </form>
      </section>

      <section className="bg-[#ffbf00] grid grid-cols-[360px_360px_360px] p-[50px_0] justify-start max-[1200px]:grid-cols-[1fr_1fr_1fr] max-[640px]:grid-cols-1 max-[640px]:gap-[30px] max-[640px]:p-[40px_20px]">
        <div className="flex flex-row items-start gap-[16px] p-[0_20px]">
          <img
            src="/assets/images/15SXN1RPk8YzEvVif7hT1UbigQ.svg"
            alt=""
            width={24}
            height={24}
            className="block shrink-0"
          />
          <div className="flex flex-col gap-[4px]">
            <h2 className="font-['Neuton','Neuton_Placeholder',serif] text-[24px] font-normal leading-[31.2px] text-[#5a0808]">
              whatsapp
            </h2>
            <a href="tel:+6287839541682" className="font-['BDO_Grotesk_Variable','BDO_Grotesk_Variable_Placeholder',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#5a0808] no-underline">
              +62 878 3954 1682
            </a>
          </div>
        </div>

        <div className="flex flex-row items-start gap-[16px] p-[0_20px]">
          <img
            src="/assets/images/UonNDMdwajuLkpDAl8Rw4Qs1MSs.svg"
            alt=""
            width={24}
            height={24}
            className="block shrink-0"
          />
          <div className="flex flex-col gap-[4px]">
            <h2 className="font-['Neuton','Neuton_Placeholder',serif] text-[24px] font-normal leading-[31.2px] text-[#5a0808]">
              Email
            </h2>
            <a href="mailto:hello@yojuid.com" className="font-['BDO_Grotesk_Variable','BDO_Grotesk_Variable_Placeholder',sans-serif] text-[16px] font-normal leading-[22.4px] text-[#5a0808] no-underline">
              hello@yojuid.com
            </a>
          </div>
        </div>

        <div className="flex flex-row items-start gap-[16px] p-[0_20px]">
          <img
            src="/assets/images/YBfgh7HASs9UF3JEup8M2Ypd5E.svg"
            alt=""
            width={64}
            height={64}
            className="block shrink-0"
          />
          <div className="flex flex-col gap-[4px]">
            <h2 className="font-['Neuton','Neuton_Placeholder',serif] text-[24px] font-normal leading-[31.2px] text-[#5a0808]">
              ikuti kami
            </h2>
            <div className="flex flex-row gap-[16px] mt-[4px]">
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
      </section>
    </>
  );
}
