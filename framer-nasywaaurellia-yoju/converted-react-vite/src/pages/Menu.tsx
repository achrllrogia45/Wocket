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
      <section className="pt-[156px] bg-[#ffbf00] max-[1340px]:pt-[120px] max-[640px]:pt-[100px]">
        <img
          src="/assets/images/GxjcVICmZIhAJ09iIob5W0eN8OY.png"
          alt="Yoju Cold-Pressed"
          className="block w-full h-[761px] object-cover max-[1340px]:h-[620px] max-[640px]:h-[420px]"
        />
      </section>

      <section className="bg-[#ffbf00] flex flex-col items-center gap-[100px] p-[52px_30px_100px] max-[640px]:gap-[60px] max-[640px]:p-[40px_20px_80px]">
        <p className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-normal leading-[22.4px] text-center text-white max-w-[1080px]">
          100% jus murni dari buah dan sayur segar pilihan. Tanpa tambahan gula, air, maupun pengawet.
        </p>

        <div className="grid grid-cols-[625px_625px] gap-[50px] max-[1340px]:grid-cols-1 max-[1340px]:gap-[80px] max-[1340px]:max-w-[625px] max-[640px]:gap-[60px]">
          {menuItems.map((item) => (
            <div key={item.name} className="flex flex-row items-center justify-start gap-[40px] max-[640px]:flex-col max-[640px]:gap-[16px] max-[640px]:w-full">
              <div className="shrink-0 w-[175px] h-[175px] rounded-full overflow-hidden -rotate-2">
                <img src={item.img} alt={item.name} className="block w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex flex-row items-center justify-between gap-[20px] min-h-[100px] max-[640px]:flex-col max-[640px]:items-center max-[640px]:gap-[6px]">
                <div className="flex-1 flex flex-col items-center justify-center gap-[4px]">
                  <h3 className="font-['Poppins',sans-serif] text-[38px] font-bold leading-[49.4px] text-left text-white whitespace-nowrap max-[640px]:text-[30px] max-[640px]:leading-[39px] max-[640px]:text-center">{item.name}</h3>
                  <p className="font-['BDO_Grotesk_Variable',sans-serif] text-[16px] font-[1000] leading-[24px] text-left text-white whitespace-nowrap">{item.ingredients}</p>
                </div>
                <span className="font-['Poppins',sans-serif] text-[38px] font-bold leading-[49.4px] text-center text-white whitespace-pre shrink-0 max-[640px]:text-[30px] max-[640px]:leading-[39px]">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
