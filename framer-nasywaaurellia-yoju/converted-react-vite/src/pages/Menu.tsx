interface MenuItem {
  name: string;
  ingredients: string;
  price: string;
  img: string;
}

// Data from Framer export subpages/menu.html (source of truth)
const menuItems: MenuItem[] = [
  { name: 'Red Ocean', ingredients: 'Semangka, Anggur, Pear, Mint', price: '38.000', img: '/assets/images/oZlxbuPzNjjLaFl2TpYgjbWqJgM.png' },
  { name: 'Bloody Marrie', ingredients: 'Semangka, Anggur, Pear, Mint', price: '38.000', img: '/assets/images/slYCFc5HmuMKPoaEaAJSJjeLCl0.png' },
  { name: 'Yellow Fighter', ingredients: 'Semangka, Anggur, Pear, Mint', price: '38.000', img: '/assets/images/bR9CcC75tXKeywizjsWwZb3TdM.png' },
  { name: 'Green Honey', ingredients: 'Semangka, Anggur, Pear, Mint', price: '38.000', img: '/assets/images/8zm15J6VWX5Bs59iJG6gYxEU.png' },
  { name: 'Dragonberry', ingredients: 'Semangka, Anggur, Pear, Mint', price: '38.000', img: '/assets/images/cOyyHpQUuUCPOlT6i7Hl05dhsE.png' },
  { name: 'Hawaiian Breeze', ingredients: 'Semangka, Anggur, Pear, Mint', price: '38.000', img: '/assets/images/71ptgM5jJBByG5TsbBFV63oAuXE.png' },
  { name: 'Mango Plum', ingredients: 'Semangka, Anggur, Pear, Mint', price: '38.000', img: '/assets/images/IDGGwQDKQoLadJ67h0tYE7eqTg4.png' },
];

export default function Menu() {
  return (
    <>
      <section className="pt-[156px] bg-[#ffbf00] max-[767.98px]:pt-[72px]">
        <img
          src="/assets/images/GxjcVICmZIhAJ09iIob5W0eN8OY.png"
          alt="Yoju Cold-Pressed"
          className="block h-[761px] w-full object-cover"
        />
      </section>

      <section className="flex flex-col items-center bg-[#ffbf00] p-[74px_30px_100px] max-[767.98px]:p-[105px_20px_80px]">
        <p className="w-[1080px] max-w-none text-center font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-white max-[767.98px]:w-[1080px]">
          100% jus murni dari buah dan sayur segar pilihan. Tanpa tambahan gula, air, maupun pengawet.
        </p>

        <div className="grid w-full max-w-[1220px] grid-cols-[585px_585px] justify-center gap-[50px] max-[767.98px]:grid-cols-1 max-[767.98px]:gap-[60px]">
          {menuItems.map((item) => (
            <div
              key={item.name}
              className="flex h-[175px] flex-row items-start justify-start gap-[40px] max-[767.98px]:h-auto max-[767.98px]:w-full max-[767.98px]:flex-col max-[767.98px]:items-center max-[767.98px]:gap-[16px]"
            >
              <div className="h-[181px] w-[181px] shrink-0 overflow-hidden rounded-full">
                <img src={item.img} alt={item.name} className="block h-full w-full object-cover" />
              </div>
              <div className="flex min-w-0 flex-1 flex-row items-center justify-between gap-[20px] pt-[15px] max-[767.98px]:w-full max-[767.98px]:flex-col max-[767.98px]:items-center max-[767.98px]:pt-0 max-[767.98px]:gap-[6px]">
                <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-[4px]">
                  <h3 className="w-full whitespace-nowrap text-left font-['Poppins',sans-serif] text-[38px] font-bold leading-[49.4px] text-white max-[767.98px]:text-center max-[767.98px]:text-[30px] max-[767.98px]:leading-[39px]">
                    {item.name}
                  </h3>
                  <p className="w-full whitespace-nowrap text-left font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] leading-[24px] text-white max-[767.98px]:text-center">
                    {item.ingredients}
                  </p>
                </div>
                <span className="shrink-0 whitespace-pre text-center font-['Poppins',sans-serif] text-[38px] font-bold leading-[49.4px] text-white max-[767.98px]:text-[30px] max-[767.98px]:leading-[39px]">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
