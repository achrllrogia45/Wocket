import './Menu.css';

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
      <section className="menu-hero">
        <img
          src="/assets/images/GxjcVICmZIhAJ09iIob5W0eN8OY.png"
          alt="Yoju Cold-Pressed"
          className="menu-hero-img"
        />
      </section>

      <section className="menu-section">
        <p className="menu-description">
          100% jus murni dari buah dan sayur segar pilihan. Tanpa tambahan gula, air, maupun pengawet.
        </p>

        <div className="menu-grid">
          {menuItems.map((item) => (
            <div key={item.name} className="menu-item">
              <div className="menu-item-img-wrap">
                <img src={item.img} alt={item.name} className="menu-item-img" />
              </div>
              <div className="menu-item-content">
                <div className="menu-item-text">
                  <h3 className="menu-item-name">{item.name}</h3>
                  <p className="menu-item-ingredients">{item.ingredients}</p>
                </div>
                <span className="menu-item-price">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
