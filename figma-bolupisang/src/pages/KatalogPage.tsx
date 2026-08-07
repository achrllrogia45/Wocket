import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GradientHero } from '../components/ui/GradientHero'
import { FilterTabs } from '../components/ui/FilterTabs'
import { Button } from '../components/ui/Button'

interface Product {
  id: string
  name: string
  price: string
  description: string
  image: string
  categories: string[]
  badge?: string
  tag: string
}

const products: Product[] = [
  {
    id: 'pisang-besar',
    name: 'Bolu Pisang Besar',
    price: '52K',
    description: 'Porsi terbesar dan pilihan terbaik untuk menambah menu cemilan dalam acara keluarga. berat sekitar 1000gr.',
    image: '/assets/3.jpg',
    categories: ['Pisang', 'Ukuran Besar'],
    badge: '⏱ Dibuat dadakan',
    tag: 'PISANG',
  },
  {
    id: 'pisang-sedang',
    name: 'Bolu Pisang Sedang',
    price: '24K',
    description: 'Porsi paling ramah untuk cemilan rumah dan keluarga kecil anda. memiliki berat sekitar 500gr.',
    image: '/assets/5.jpg',
    categories: ['Pisang', 'Ukuran Sedang'],
    badge: '☆ Produk Terbaik',
    tag: 'PISANG',
  },
  {
    id: 'pisang-kecil',
    name: 'Bolu Pisang Kecil',
    price: '70K',
    description: 'Paket yang cocok untuk berbagi. dalam satu kotak berisi 12pcs bolu kecil. Memiliki berat 100gr per-pcs.',
    image: '/assets/1.jpg',
    categories: ['Pisang', 'Ukuran Sedang'],
    tag: 'PISANG',
  },
  {
    id: 'ontjbekoek',
    name: 'Bolu Ontjbekoek',
    price: '40K',
    description: 'Bolu kaya akan rempah dengan rasa manis dari gula aren. Bolu legenda resep peninggalan Belanda. Memiliki berat sekitar 500gr.',
    image: '/assets/4.jpg',
    categories: ['Ukuran Sedang'],
    tag: 'UKURAN SEDANG',
  },
  {
    id: 'pandan',
    name: 'Bolu Pandan',
    price: '36K',
    description: 'Wangi Pandan yang nyaman pada bolu dan diiringi gurih santan dan warna hijau alami pandan. Memiliki berat sekitar 1000gr.',
    image: '/assets/7.png',
    categories: ['Ukuran Besar'],
    tag: 'UKURAN BESAR',
  },
  {
    id: 'marmer',
    name: 'Bolu Marmer',
    price: '38K',
    description: 'Bolu tradisional dengan rasa adonan asli dann dihiasi corak marmer rasa coklat. Memiliki berat sekitar 1000gr.',
    image: '/assets/8.png',
    categories: ['Ukuran Besar'],
    tag: 'UKURAN BESAR',
  },
]

const filterTabs = [
  { id: 'semua', label: 'Semua' },
  { id: 'pisang', label: 'Pisang' },
  { id: 'besar', label: 'Ukuran Besar' },
  { id: 'sedang', label: 'Ukuran Sedang' },
]

export const KatalogPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('semua')
  const navigate = useNavigate()

  const filteredProducts = products.filter((product) => {
    if (activeTab === 'semua') return true
    if (activeTab === 'pisang') return product.categories.includes('Pisang')
    if (activeTab === 'besar') return product.categories.includes('Ukuran Besar')
    if (activeTab === 'sedang') return product.categories.includes('Ukuran Sedang')
    return true
  })

  return (
    <GradientHero imageSrc="/assets/katalog-hero.png" imageAlt="Banner Katalog">
      {/* Header Title */}
      <div className="text-center mb-10">
        <h1 className="text-text-primary text-[32px] font-bold font-display mb-3">
          Macam-macam Bolu
        </h1>
        <p className="text-text-secondary text-[13px] sm:text-base font-body max-w-[600px] mx-auto">
          Aneka ragam bolu dapat menambah kehangatan dalam acara anda.
        </p>
      </div>

      {/* Filters */}
      <FilterTabs tabs={filterTabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-[#E3C881]/10 rounded-lg border border-border-lighter p-5 flex flex-col justify-between shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div>
              {/* Image (Clickable to open Detail View) */}
              <div
                onClick={() => navigate(`/katalog/${product.id}`)}
                className="relative w-full h-[240px] rounded-xl overflow-hidden mb-5 cursor-pointer hover:opacity-95 transition-opacity border border-border-light/20"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-top"
                />
                {product.badge && (
                  <div className="absolute top-3 left-3 bg-white/80 backdrop-blur-xs border border-accent rounded-sm px-2.5 py-1 text-[11px] font-bold text-badge-brown flex items-center gap-1 shadow-xs">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Name & Price */}
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-text-primary text-[24px] font-bold font-display">
                  {product.name}
                </h3>
                <span className="text-brown text-base font-bold font-body">
                  {product.price}
                </span>
              </div>

              {/* Description */}
              <p className="text-text-secondary text-[13px] leading-relaxed mb-6 font-body min-h-[40px]">
                {product.description}
              </p>
            </div>

            {/* Tag and Button */}
            <div className="flex items-center justify-between pt-4 border-bg-cream">
              <span className="bg-text-secondary/5 text-text-secondary text-[11px] font-bold px-3 py-1.5 rounded-md font-body">
                {product.tag}
              </span>
              <Button
                onClick={() => navigate(`/katalog/${product.id}`)}
                className="!bg-primary !text-white !rounded-sm"
              >
                Keranjang
              </Button>
            </div>
          </div>
        ))}
      </div>
    </GradientHero>
  )
}
