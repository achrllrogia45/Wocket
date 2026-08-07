const locations = [
  {
    name: 'Booth PVJ',
    address:
      'Guess & Mango, Paris Van Java Mall, Lantai, RL Depan, Cipedes, Sukajadi, Bandung City, West Java 40162',
    phone: '087839541682',
    mapsUrl: 'https://maps.app.goo.gl/PhxRfLzQinD3VcvAA',
    img: '/assets/images/uFkBCZP0cqTCJJHET1x1vLVatI.png',
  },
  {
    name: 'Rumah Produksi',
    address:
      'no.m1, residance Jl. Cipedes Tengah No.1 RT.6, Cipedes, Kec. Sukajadi, Kota Bandung, Jawa Barat 40163',
    phone: '087839541682',
    mapsUrl: 'https://maps.app.goo.gl/tRAjMkPYixZE91gb6',
    img: '/assets/images/b0Yung7yESlMpoCidzaXILJFo.png',
  },
];

export default function Location() {
  return (
    <>
      <section className="bg-[#ffbf00] pt-[136px] flex justify-center max-[980px]:pt-[100px]">
        <img
          src="/assets/images/uFkBCZP0cqTCJJHET1x1vLVatI.png"
          alt="Yoju Location"
          className="block w-[1360px] max-w-full h-[400px] object-cover max-[980px]:h-[300px]"
        />
      </section>

      <section className="bg-[#ffbf00] grid grid-cols-[460px_460px_460px] gap-[30px] justify-center p-[44px_0_13px] max-[1440px]:grid-cols-[460px_460px] max-[980px]:grid-cols-1 max-[980px]:p-[30px_20px]">
        {locations.map((loc) => (
          <div
            key={loc.name}
            className="bg-[#fffbf5] flex flex-col items-start gap-[20px] p-[20px]"
          >
            <div className="rounded-[10px] overflow-hidden">
              <img
                src={loc.img}
                alt={loc.name}
                className="block w-[420px] h-[284px] object-cover max-[980px]:w-full max-[980px]:h-auto max-[980px]:aspect-[420/284]"
              />
            </div>
            <div className="flex flex-col items-start gap-[10px]">
              <h3 className="font-['Neuton','Neuton_Placeholder',serif] text-[30px] font-[400] leading-[33px] text-[#5a0808]">
                {loc.name}
              </h3>
              <p className="font-['BDO_Grotesk_Variable','BDO_Grotesk_Variable_Placeholder',sans-serif] text-[16px] font-[400] leading-[22.4px] text-[#7b3a38] max-w-[420px]">
                {loc.address}
              </p>
            </div>
            <div className="flex flex-row items-center justify-between w-full">
              <a
                href={`tel:${loc.phone}`}
                className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] leading-[24px] text-[#5a0808] whitespace-pre-wrap no-underline"
              >
                {loc.phone}
              </a>
              <a
                href={loc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-row items-center justify-center gap-[8px] bg-[#fee473] rounded-[100px] px-[24px] py-[12px] font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] leading-[24px] text-[#5a0808] no-underline whitespace-pre"
              >
                Get directions
                <img
                  src="/assets/images/chYn6I7oS6uNm5ENVFhKRI3YYEI.svg"
                  alt=""
                  width={12}
                  height={10}
                  className="block"
                />
              </a>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
