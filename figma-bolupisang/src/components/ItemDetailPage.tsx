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
        className="flex items-center gap-2 text-primary font-semibold text-sm mb-8 hover:opacity-80 cursor-pointer"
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
            <span className="bg-accent text-badge-brown text-xs font-semibold px-3.5 py-1 rounded-md">
              {detail.badges[0]}
            </span>
            <span className="bg-text-secondary/10 text-text-secondary text-xs font-semibold px-3.5 py-1 rounded-md">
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
          <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
            {detail.description}
          </p>

          {/* Highlight Spec Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Card 1 - Duration */}
            <div className="bg-bg-light-cream border border-border-light p-4 rounded-xl flex items-center gap-3">
              <img src="/assets/time.svg" alt="" className="w-8 h-8 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-text-secondary text-[11px] font-semibold uppercase tracking-wide leading-tight">
                  Durasi Dimasak
                </span>
                <span className="text-text-primary text-lg font-bold leading-tight">
                  {detail.duration}
                </span>
              </div>
            </div>

            {/* Card 2 - Banana Ratio */}
            <div className="bg-bg-light-cream border border-border-light p-4 rounded-xl flex items-center gap-3">
              <img src="/assets/sparkle.svg" alt="" className="w-8 h-8 flex-shrink-0" />
              <div className="flex flex-col">
                <span className="text-text-secondary text-[11px] font-semibold uppercase tracking-wide leading-tight">
                  Perbandingan Pisang
                </span>
                <span className="text-text-primary text-lg font-bold leading-tight">
                  {detail.bananaRatio || 'N/A'}
                </span>
              </div>
            </div>
          </div>

          {/* Keunikan list */}
          <div>
            <h3 className="text-brown text-lg font-bold font-accent mb-1">
              Keunikan
            </h3>
            <div className="w-full h-0.5 bg-border-light mb-4" />
            <ul className="flex flex-col gap-2.5">
              {detail.uniqueness.map((point, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm font-body text-text-secondary">
                  <span className="text-brown text-xs mt-1">●</span>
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
            <img src="/assets/food.svg" alt="" className="w-5 h-5" />
            <h3 className="text-brown font-bold font-accent text-2xl">
              Informasi Nilai Gizi
            </h3>
          </div>
          <div className="flex flex-col gap-3 font-body text-sm">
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
            <img src="/assets/container.svg" alt="" className="w-5 h-5" />
            <h3 className="text-brown font-bold font-accent text-2xl">
              Tips Penyimpanan
            </h3>
          </div>
          <ul className="flex flex-col gap-4 text-xs sm:text-sm font-body text-text-secondary">
            <li className="flex items-start gap-2.5">
              <img src="/assets/freezer.svg" alt="" className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Simpan didalam kulkas dalam keadaan tertutup</span>
            </li>
            <li className="flex items-start gap-2.5">
              <img src="/assets/freezer.svg" alt="" className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Akan lebih awet jika disimpan dalam freezer! bisa tahan lebih dari seminggu.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <img src="/assets/oven.svg" alt="" className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>Hangatkan dengan oven atau kukus, bisa lebbih instan lagi pakai pemanggang di kompor biasa.</span>
            </li>
          </ul>
        </div>

        {/* Box 3: Visi Misi Kami */}
        <div className="bg-brown rounded-2xl p-8 text-white flex flex-col justify-between shadow-sm min-h-[250px]">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/assets/check_white.svg" alt="" className="w-5 h-5" />
              <h3 className="font-bold font-accent text-2xl">
                Visi Misi Kami
              </h3>
            </div>
            <p className="text-white/90 italic text-sm font-body leading-relaxed">
              "Kami mempertahankan kualitas untuk menjadi salah satu oleh oleh jadul terbaik di Bandung.."
            </p>
          </div>
          {/* Founder badge info */}
          <div className="flex items-center gap-3 pt-6 border-t border-white/10 mt-4">
            <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center text-badge-brown font-bold text-lg">
              FS
            </div>
            <div>
              <span className="font-bold text-sm block font-body">Faisal Sukur</span>
              <span className="text-white/60 text-xs font-body">Founder</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
