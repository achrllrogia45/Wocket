import './Location.css';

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
      <section className="loc-hero">
        <img
          src="/assets/images/08TKQYfuMQZBCbSkXmsXYArtY.png"
          alt="Yoju Location"
          className="loc-hero-img"
        />
      </section>

      <section className="loc-section">
        {locations.map((loc) => (
          <div key={loc.name} className="loc-card">
            <div className="loc-card-top">
              <img src={loc.img} alt={loc.name} className="loc-card-img" />
            </div>
            <div className="loc-card-center">
              <h3 className="loc-card-title">{loc.name}</h3>
              <p className="loc-card-address">{loc.address}</p>
            </div>
            <div className="loc-card-bottom">
              <a
                href={`tel:${loc.phone}`}
                className="loc-card-phone"
              >
                {loc.phone}
              </a>
              <a
                href={loc.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="loc-card-btn"
              >
                Get directions
                <img
                  src="/assets/images/chYn6I7oS6uNm5ENVFhKRI3YYEI.svg"
                  alt=""
                  width={12}
                  height={10}
                  className="loc-card-btn-icon"
                />
              </a>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
