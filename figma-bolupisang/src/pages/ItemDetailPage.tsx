import React from 'react'

interface ProductDetail {
  id: string
  name: string
  price: string
  description: string
  image: string
  badges: string[]
  duration: string
  bananaRatio?: string
  uniqueness: string[]
  nutrition: {
    servingSize: string
    calories: string
    fat: string
    carbs: string
    protein: string
  }
}

const itemDetailsData: Record<string, ProductDetail> = {
  'pisang-sedang': {
    id: 'pisang-sedang',
    name: 'Bolu Pisang Sedang',
    price: '24K',
    description: 'Porsi paling ramah untuk cemilan rumah dan keluarga kecil anda. memiliki berat sekitar 500gr.',
    image: '/assets/5.jpg',
    badges: ['Produk Terbaik', 'Pisang'],
    duration: '65 Menit',
    bananaRatio: '50%',
    uniqueness: [
      'Dibuat dari pisang ambon segar.',
      'Rasa pisang legit dan memiliki tekstur lembut.',
      'Dimasak mendadak di hari yang sama.',
      'Menggunakan alat modern dan bersih.',
      'Manis alami dari pisang.',
    ],
    nutrition: {
      servingSize: '1 Slice (85g)',
      calories: '120 Kkal',
      fat: '14g',
      carbs: '42g',
      protein: '5g',
    },
  },
  'pisang-besar': {
    id: 'pisang-besar',
    name: 'Bolu Pisang Besar',
    price: '52K',
    description: 'Porsi terbesar dan pilihan terbaik untuk menambah menu cemilan dalam acara keluarga. berat sekitar 1000gr.',
    image: '/assets/3.jpg',
    badges: ['Produk TOP', 'Pisang'],
    duration: '65 Menit',
    bananaRatio: '50%',
    uniqueness: [
      'Dibuat dari pisang ambon segar.',
      'Rasa pisang legit dan memiliki tekstur lembut.',
      'Dimasak mendadak di hari yang sama.',
      'Menggunakan alat modern dan bersih.',
      'Manis alami dari pisang.',
      'Ukurannya besar dan puas.',
      'Cocok untuk acara keluarga',
    ],
    nutrition: {
      servingSize: '1 Slice (85g)',
      calories: '120 Kkal',
      fat: '14g',
      carbs: '42g',
      protein: '5g',
    },
  },
  'pisang-kecil': {
    id: 'pisang-kecil',
    name: 'Bolu Pisang Kecil',
    price: '70K',
    description: 'Paket yang cocok untuk berbagi. dalam satu kotak berisi 12pcs bolu kecil. Memiliki berat 100gr per-pcs.',
    image: '/assets/1.jpg',
    badges: ['Produk Terbaik', 'Pisang'],
    duration: '65 Menit',
    bananaRatio: '50%',
    uniqueness: [
      'Dibuat dari pisang ambon segar.',
      'Rasa pisang legit dan memiliki tekstur lembut.',
      'Dimasak mendadak di hari yang sama.',
      'Menggunakan alat modern dan bersih.',
      'Manis alami dari pisang.',
      'Ukurannya kecil dan praktis.',
      'Cocok untuk berbagi',
    ],
    nutrition: {
      servingSize: '85g',
      calories: '120 Kkal',
      fat: '14g',
      carbs: '42g',
      protein: '5g',
    },
  },
  'ontjbekoek': {
    id: 'ontjbekoek',
    name: 'Bolu Ontjbekoek',
    price: '40K',
    description: 'Bolu kaya akan rempah dengan rasa manis dari gula aren. Bolu legenda resep peninggalan Belanda. Memiliki berat sekitar 500gr.',
    image: '/assets/4.jpg',
    badges: ['Bikin Nostalgia', 'Ukuran Sedang'],
    duration: '65 Menit',
    bananaRatio: '50%',
    uniqueness: [
      'Dibuat dari rempah asli.',
      'Rasa Lembut dan legit dari gula aren.',
      'Dimasak mendadak di hari yang sama.',
      'Menggunakan alat modern dan bersih.',
      'Manis alami Gula Aren.',
      'Ukurannya Sedang dan cocok untuk oleh-oleh',
    ],
    nutrition: {
      servingSize: '85g',
      calories: '120 Kkal',
      fat: '14g',
      carbs: '20g',
      protein: '5g',
    },
  },
  'pandan': {
    id: 'pandan',
    name: 'Bolu Pandan',
    price: '36K',
    description: 'Wangi Pandan yang nyaman pada bolu dan diiringi gurih santan dan warna hijau alami pandan. Memiliki berat sekitar 1000gr.',
    image: '/assets/7.png',
    badges: ['Bikin Nostalgia', 'Ukuran Besar'],
    duration: '65 Menit',
    bananaRatio: '50%',
    uniqueness: [
      'Dibuat dengan daun pandan segar.',
      'Aroma pandan yang bikin nyaman.',
      'Dimasak mendadak di hari yang sama.',
      'Menggunakan alat modern dan bersih.',
      'Manis alami dari gula tebu.',
      'Ukurannya yang besar cocok untuk melengkapi cemilan dalam acara',
    ],
    nutrition: {
      servingSize: '85g',
      calories: '120 Kkal',
      fat: '14g',
      carbs: '20g',
      protein: '5g',
    },
  },
  'marmer': {
    id: 'marmer',
    name: 'Bolu Marmer',
    price: '38K',
    description: 'Bolu tradisional dengan rasa adonan asli dan dihiasi corak marmer rasa coklat. Memiliki berat sekitar 1000gr.',
    image: '/assets/8.png',
    badges: ['Bikin Nostalgia', 'Ukuran Besar'],
    duration: '65 Menit',
    bananaRatio: '50%',
    uniqueness: [
      'Dibuat dengan resep bolu jadul.',
      'Aroma bolu yang khas dominan vanila.',
      'Dimasak mendadak di hari yang sama.',
      'Menggunakan alat modern dan bersih.',
      'Corak dari adonan rasa coklat.',
      'Ukurannya yang besar cocok untuk melengkapi cemilan dalam acara',
    ],
    nutrition: {
      servingSize: '85g',
      calories: '120 Kkal',
      fat: '14g',
      carbs: '20g',
      protein: '5g',
    },
  },
}

interface ItemDetailPageProps {
  productId: string
  onBack: () => void
}

export const ItemDetailPage: React.FC<ItemDetailPageProps> = ({ productId, onBack }) => {
  const detail = itemDetailsData[productId] || itemDetailsData['pisang-sedang']

  return (
    <div className="bg-bg-cream py-10 px-4 sm:px-10 max-w-[1440px] mx-auto font-body">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-primary font-semibold text-[13px] mb-8 hover:opacity-80 cursor-pointer"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
        Kembali ke Katalog
      </button>

      {/* Main info section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-16 items-start">
        {/* Left Column: Image */}
        <div className="lg:col-span-7 w-full rounded-2xl overflow-hidden shadow-md border border-border-light">
          <img src={detail.image} alt={detail.name} className="w-full h-auto object-cover aspect-[4/3] sm:aspect-video lg:aspect-auto" />
        </div>

        {/* Right Column: details */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Badges */}
          <div className="flex gap-2.5">
            <span className="bg-accent text-badge-brown text-[11px] font-semibold px-3.5 py-1 rounded-md">
              {detail.badges[0]}
            </span>
            <span className="bg-text-secondary/10 text-text-secondary text-[11px] font-semibold px-3.5 py-1 rounded-md">
              {detail.badges[1]}
            </span>
          </div>

          {/* Title */}
          <div className="border-b border-border-light pb-4">
            <h1 className="text-text-primary text-[32px] font-bold font-display leading-[52.8px] tracking-[-0.96px]">
              {detail.name}
            </h1>
          </div>

          {/* Description */}
          <p className="text-text-secondary text-[13px] sm:text-base leading-relaxed">
            {detail.description}
          </p>

          {/* Highlight Spec Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Card 1 - Duration */}
            <div className="bg-bg-light-cream border border-border-light p-4 rounded-xl flex items-center gap-3">
              <svg viewBox="0 0 30 30" fill="none" className="w-8 h-8 flex-shrink-0" aria-hidden="true"><path d="M19.95 22.05L22.05 19.95L16.5 14.4V7.5H13.5V15.6L19.95 22.05V22.05M15 30C12.925 30 10.975 29.6063 9.15 28.8188C7.325 28.0313 5.7375 26.9625 4.3875 25.6125C3.0375 24.2625 1.96875 22.675 1.18125 20.85C0.39375 19.025 0 17.075 0 15C0 12.925 0.39375 10.975 1.18125 9.15C1.96875 7.325 3.0375 5.7375 4.3875 4.3875C5.7375 3.0375 7.325 1.96875 9.15 1.18125C10.975 0.39375 12.925 0 15 0C17.075 0 19.025 0.39375 20.85 1.18125C22.675 1.96875 24.2625 3.0375 25.6125 4.3875C26.9625 5.7375 28.0313 7.325 28.8188 9.15C29.6063 10.975 30 12.925 30 15C30 17.075 29.6063 19.025 28.8188 20.85C28.0313 22.675 26.9625 24.2625 25.6125 25.6125C24.2625 26.9625 22.675 28.0313 20.85 28.8188C19.025 29.6063 17.075 30 15 30V30M15 15V15V15V15V15V15V15V15V15V15M15 27C18.325 27 21.1562 25.8312 23.4937 23.4937C25.8312 21.1562 27 18.325 27 15C27 11.675 25.8312 8.84375 23.4937 6.50625C21.1562 4.16875 18.325 3 15 3C11.675 3 8.84375 4.16875 6.50625 6.50625C4.16875 8.84375 3 11.675 3 15C3 18.325 4.16875 21.1562 6.50625 23.4937C8.84375 25.8312 11.675 27 15 27V27" fill="none"/></svg>
              <div className="flex flex-col">
                <span className="text-text-secondary text-[11px] font-semibold uppercase tracking-wide leading-tight">
                  Durasi Dimasak
                </span>
                <span className="text-text-primary text-base font-bold leading-tight">
                  {detail.duration}
                </span>
              </div>
            </div>

            {/* Card 2 - Banana Ratio */}
            <div className="bg-bg-light-cream border border-border-light p-4 rounded-xl flex items-center gap-3">
              <svg viewBox="0 0 30 30" fill="none" className="w-8 h-8 flex-shrink-0" aria-hidden="true"><path d="M24 10.6667L22.3333 7L18.6667 5.33333L22.3333 3.66667L24 0L25.6667 3.66667L29.3333 5.33333L25.6667 7L24 10.6667ZM24 29.3333L22.3333 25.6667L18.6667 24L22.3333 22.3333L24 18.6667L25.6667 22.3333L29.3333 24L25.6667 25.6667L24 29.3333ZM10.6667 25.3333L7.33333 18L0 14.6667L7.33333 11.3333L10.6667 4L14 11.3333L21.3333 14.6667L14 18L10.6667 25.3333ZM10.6667 18.8667L12 16L14.8667 14.6667L12 13.3333L10.6667 10.4667L9.33333 13.3333L6.46667 14.6667L9.33333 16L10.6667 18.8667Z" fill="none"/></svg>
              <div className="flex flex-col">
                <span className="text-text-secondary text-[11px] font-semibold uppercase tracking-wide leading-tight">
                  Perbandingan Pisang
                </span>
                <span className="text-text-primary text-base font-bold leading-tight">
                  {detail.bananaRatio || 'N/A'}
                </span>
              </div>
            </div>
          </div>

          {/* Keunikan list */}
          <div>
            <h3 className="text-brown text-base font-bold font-accent mb-1">
              Keunikan
            </h3>
            <div className="w-full h-0.5 bg-border-light mb-4" />
            <ul className="flex flex-col gap-2.5">
              {detail.uniqueness.map((point, index) => (
                <li key={index} className="flex items-start gap-2.5 text-[13px] font-body text-text-secondary">
                  <span className="text-brown text-[11px] mt-1">●</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Nutrition, storage and vision/mission */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Box 1: Nutrition info */}
        <div className="bg-white rounded-2xl border border-border-light p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <svg viewBox="0 0 14 20" fill="none" className="w-5 h-5" aria-hidden="true"><path d="M7 19.0181C5.05 19.0181 3.39583 18.3389 2.0375 16.9806C0.679167 15.6223 0 13.9681 0 12.0181C0 10.4514 0.4625 9.04727 1.3875 7.8056C2.3125 6.56394 3.525 5.72644 5.025 5.2931C4.69167 5.20977 4.36667 5.08894 4.05 4.9306C3.73333 4.77227 3.45 4.5681 3.2 4.3181C2.65 3.7681 2.29583 3.11394 2.1375 2.3556C1.97917 1.59727 1.94167 0.826437 2.025 0.0431034C2.80833 -0.0402299 3.57917 -0.00272988 4.3375 0.155603C5.09583 0.313937 5.75 0.668103 6.3 1.2181C6.68333 1.60144 6.9625 2.03477 7.1375 2.5181C7.3125 3.00144 7.425 3.50977 7.475 4.0431C7.69167 3.52644 7.95417 3.03894 8.2625 2.5806C8.57083 2.12227 8.91667 1.70144 9.3 1.3181C9.48333 1.13477 9.71667 1.0431 10 1.0431C10.2833 1.0431 10.5167 1.13477 10.7 1.3181C10.8833 1.50144 10.975 1.73477 10.975 2.0181C10.975 2.30144 10.8833 2.53477 10.7 2.7181C10.3333 3.08477 10.0083 3.48894 9.725 3.9306C9.44167 4.37227 9.23333 4.8431 9.1 5.3431C10.5667 5.80977 11.75 6.6556 12.65 7.8806C13.55 9.1056 14 10.4848 14 12.0181C14 13.9681 13.3208 15.6223 11.9625 16.9806C10.6042 18.3389 8.95 19.0181 7 19.0181ZM7 17.0181C8.38333 17.0181 9.5625 16.5306 10.5375 15.5556C11.5125 14.5806 12 13.4014 12 12.0181C12 10.6348 11.5125 9.4556 10.5375 8.4806C9.5625 7.5056 8.38333 7.0181 7 7.0181C5.61667 7.0181 4.4375 7.5056 3.4625 8.4806C2.4875 9.4556 2 10.6348 2 12.0181C2 13.4014 2.4875 14.5806 3.4625 15.5556C4.4375 16.5306 5.61667 17.0181 7 17.0181Z" fill="none"/></svg>
            <h3 className="text-brown font-bold font-accent text-[24px]">
              Informasi Nilai Gizi
            </h3>
          </div>
          <div className="flex flex-col gap-3 font-body text-[13px]">
            <div className="flex justify-between border-b border-border-medium pb-3">
              <span className="text-text-secondary">Takaran Saji</span>
              <span className="text-text-primary font-bold">{detail.nutrition.servingSize}</span>
            </div>
            <div className="flex justify-between border-b border-border-medium pb-3">
              <span className="text-text-secondary">Kalori</span>
              <span className="text-text-primary font-bold">{detail.nutrition.calories}</span>
            </div>
            <div className="flex justify-between border-b border-border-medium pb-3">
              <span className="text-text-secondary">Total Lemak</span>
              <span className="text-text-primary font-bold">{detail.nutrition.fat}</span>
            </div>
            <div className="flex justify-between border-b border-border-medium pb-3">
              <span className="text-text-secondary">Total Karbohidrat</span>
              <span className="text-text-primary font-bold">{detail.nutrition.carbs}</span>
            </div>
            <div className="flex justify-between pb-1">
              <span className="text-text-secondary">Protein</span>
              <span className="text-text-primary font-bold">{detail.nutrition.protein}</span>
            </div>
          </div>
        </div>

        {/* Box 2: Storage Tips */}
        <div className="bg-white rounded-2xl border border-border-light p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5" aria-hidden="true"><path d="M3 20C2.45 20 1.97917 19.8042 1.5875 19.4125C1.19583 19.0208 1 18.55 1 18V6.725C0.7 6.54167 0.458333 6.30417 0.275 6.0125C0.0916667 5.72083 0 5.38333 0 5V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H18C18.55 0 19.0208 0.195833 19.4125 0.5875C19.8042 0.979167 20 1.45 20 2V5C20 5.38333 19.9083 5.72083 19.725 6.0125C19.5417 6.30417 19.3 6.54167 19 6.725V18C19 18.55 18.8042 19.0208 18.4125 19.4125C18.0208 19.8042 17.55 20 17 20H3ZM3 7V18H17V7H3ZM2 5H18V2H2V5ZM7 12H13V10H7V12Z" fill="none"/></svg>
            <h3 className="text-brown font-bold font-accent text-[24px]">
              Tips Penyimpanan
            </h3>
          </div>
          <ul className="flex flex-col gap-4 text-[11px] sm:text-[13px] font-body text-text-secondary">
            <li className="flex items-start gap-2.5">
              <svg viewBox="0 0 16 20" fill="none" className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true"><path d="M4 6V3H6V6H4ZM4 15V10H6V15H4ZM2 20C1.45 20 0.979167 19.8042 0.5875 19.4125C0.195833 19.0208 0 18.55 0 18V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H14C14.55 0 15.0208 0.195833 15.4125 0.5875C15.8042 0.979167 16 1.45 16 2V18C16 18.55 15.8042 19.0208 15.4125 19.4125C15.0208 19.8042 14.55 20 14 20H2ZM2 18H14V9H2V18ZM2 7H14V2H2V7Z" fill="none"/></svg>
              <span>Simpan didalam kulkas dalam keadaan tertutup</span>
            </li>
            <li className="flex items-start gap-2.5">
              <svg viewBox="0 0 16 20" fill="none" className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true"><path d="M4 6V3H6V6H4ZM4 15V10H6V15H4ZM2 20C1.45 20 0.979167 19.8042 0.5875 19.4125C0.195833 19.0208 0 18.55 0 18V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H14C14.55 0 15.0208 0.195833 15.4125 0.5875C15.8042 0.979167 16 1.45 16 2V18C16 18.55 15.8042 19.0208 15.4125 19.4125C15.0208 19.8042 14.55 20 14 20H2ZM2 18H14V9H2V18ZM2 7H14V2H2V7Z" fill="none"/></svg>
              <span>Akan lebih awet jika disimpan dalam freezer! bisa tahan lebih dari seminggu.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <svg viewBox="0 0 20 16" fill="none" className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true"><path d="M2 16C1.45 16 0.979167 15.8042 0.5875 15.4125C0.195833 15.0208 0 14.55 0 14V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H18C18.55 0 19.0208 0.195833 19.4125 0.5875C19.8042 0.979167 20 1.45 20 2V14C20 14.55 19.8042 15.0208 19.4125 15.4125C19.0208 15.8042 18.55 16 18 16H2ZM2 14H12V2H2V14ZM14 14H18V2H14V14ZM15 5H17V3H15V5ZM16 9C16.2833 9 16.5208 8.90417 16.7125 8.7125C16.9042 8.52083 17 8.28333 17 8C17 7.71667 16.9042 7.47917 16.7125 7.2875C16.5208 7.09583 16.2833 7 16 7C15.7167 7 15.4792 7.09583 15.2875 7.2875C15.0958 7.47917 15 7.71667 15 8C15 8.28333 15.0958 8.52083 15.2875 8.7125C15.4792 8.90417 15.7167 9 16 9ZM16 13C16.2833 13 16.5208 12.9042 16.7125 12.7125C16.9042 12.5208 17 12.2833 17 12C17 11.7167 16.9042 11.4792 16.7125 11.2875C16.5208 11.0958 16.2833 11 16 11C15.7167 11 15.4792 11.0958 15.2875 11.2875C15.0958 11.4792 15 11.7167 15 12C15 12.2833 15.0958 12.5208 15.2875 12.7125C15.4792 12.9042 15.7167 13 16 13ZM8.25 12C7.85 12 7.50417 11.925 7.2125 11.775C6.92083 11.625 6.66667 11.4833 6.45 11.35C6.28333 11.2333 6.15 11.1458 6.05 11.0875C5.95 11.0292 5.85 11 5.75 11C5.56667 11 5.38333 11.075 5.2 11.225C5.01667 11.375 4.88333 11.5 4.8 11.6L3.375 10.2C3.55833 10 3.85417 9.75 4.2625 9.45C4.67083 9.15 5.16667 9 5.75 9C6.15 9 6.49583 9.07917 6.7875 9.2375C7.07917 9.39583 7.33333 9.54167 7.55 9.675C7.7 9.775 7.83333 9.85417 7.95 9.9125C8.06667 9.97083 8.16667 10 8.25 10C8.43333 10 8.61667 9.925 8.8 9.775C8.98333 9.625 9.11667 9.5 9.2 9.4L10.625 10.8C10.4417 11 10.1458 11.25 9.7375 11.55C9.32917 11.85 8.83333 12 8.25 12ZM8.25 7C7.85 7 7.50417 6.925 7.2125 6.775C6.92083 6.625 6.66667 6.48333 6.45 6.35C6.28333 6.23333 6.15 6.14583 6.05 6.0875C5.95 6.02917 5.85 6 5.75 6C5.56667 6 5.38333 6.075 5.2 6.225C5.01667 6.375 4.88333 6.5 4.8 6.6L3.375 5.2C3.55833 5 3.85417 4.75 4.2625 4.45C4.67083 4.15 5.16667 4 5.75 4C6.15 4 6.49583 4.07917 6.7875 4.2375C7.07917 4.39583 7.33333 4.54167 7.55 4.675C7.7 4.775 7.83333 4.85417 7.95 4.9125C8.06667 4.97083 8.16667 5 8.25 5C8.43333 5 8.61667 4.925 8.8 4.775C8.98333 4.625 9.11667 4.5 9.2 4.4L10.625 5.8C10.4417 6 10.1458 6.25 9.7375 6.55C9.32917 6.85 8.83333 7 8.25 7ZM14 14V2V14Z" fill="none"/></svg>
              <span>Hangatkan dengan oven atau kukus, bisa lebbih instan lagi pakai pemanggang di kompor biasa.</span>
            </li>
          </ul>
        </div>

        {/* Box 3: Visi Misi Kami */}
        <div className="bg-brown rounded-2xl p-8 text-white flex flex-col justify-between shadow-sm min-h-[250px]">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg viewBox="0 0 22 21" fill="none" className="w-5 h-5" aria-hidden="true"><path d="M7.6 21L5.7 17.8L2.1 17L2.45 13.3L0 10.5L2.45 7.7L2.1 4L5.7 3.2L7.6 0L11 1.45L14.4 0L16.3 3.2L19.9 4L19.55 7.7L22 10.5L19.55 13.3L19.9 17L16.3 17.8L14.4 21L11 19.55L7.6 21ZM8.45 18.45L11 17.35L13.6 18.45L15 16.05L17.75 15.4L17.5 12.6L19.35 10.5L17.5 8.35L17.75 5.55L15 4.95L13.55 2.55L11 3.65L8.4 2.55L7 4.95L4.25 5.55L4.5 8.35L2.65 10.5L4.5 12.6L4.25 15.45L7 16.05L8.45 18.45ZM9.95 14.05L15.6 8.4L14.2 6.95L9.95 11.2L7.8 9.1L6.4 10.5L9.95 14.05Z" fill="none"/></svg>
              <h3 className="font-bold font-accent text-[24px]">
                Visi Misi Kami
              </h3>
            </div>
            <p className="text-white/90 italic text-[13px] font-body leading-relaxed">
              "Kami mempertahankan kualitas untuk menjadi salah satu oleh oleh jadul terbaik di Bandung.."
            </p>
          </div>
          {/* Founder badge info */}
          <div className="flex items-center gap-3 pt-6 border-t border-white/10 mt-4">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-badge-brown font-bold text-base">
              FS
            </div>
            <div>
              <span className="font-bold text-[13px] block font-body">Faisal Sukur</span>
              <span className="text-white/60 text-[11px] font-body">Founder</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
