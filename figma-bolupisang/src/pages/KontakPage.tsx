import React, { useState } from 'react'
import { GradientHero } from '../components/ui/GradientHero'
import { FilterTabs } from '../components/ui/FilterTabs'

interface Outlet {
  id: string
  name: string
  address: string
  type: 'PUSAT' | 'CABANG'
  phone: string
  mapImage: string
  region: 'Bandung kota' | 'Kabupaten Bandung' | 'Cimahi'
}

const outlets: Outlet[] = [
  // Bandung Kota (9)
  {
    id: 'arcamanik',
    name: 'Arcamanik - Kota Bandung',
    address: 'Jl. Tanjung Sari Raya No. 1 Antapani Bandung',
    type: 'PUSAT',
    phone: '081220749749',
    mapImage: '/assets/map-arcamanik.png',
    region: 'Bandung kota',
  },
  {
    id: 'kosambi',
    name: 'Kosambi - Kota Bandung',
    address: 'Jl. Gandapura No. 1B Kosambi, Bandung',
    type: 'CABANG',
    phone: '02220508243',
    mapImage: '/assets/map-kosambi.png',
    region: 'Bandung kota',
  },
  {
    id: 'suci',
    name: 'Suci - Kota Bandung',
    address: 'Jl. PHH Mustafa (suci) No. 127B Bandung',
    type: 'CABANG',
    phone: '02220522412',
    mapImage: '/assets/map-suci.png',
    region: 'Bandung kota',
  },
  {
    id: 'setiabudi',
    name: 'Setiabudi - Kota Bandung',
    address: 'Jl. Setiabudi No.139 A (sebrang kampus NHI)',
    type: 'CABANG',
    phone: '082196358358',
    mapImage: '/assets/map-setiabudi.png',
    region: 'Bandung kota',
  },
  {
    id: 'cibaduyut',
    name: 'Cibaduyut - Kota Bandung',
    address: 'Jl. Cibaduyut Raya No.155.',
    type: 'CABANG',
    phone: '081334464464',
    mapImage: '/assets/map-cibaduyut.png',
    region: 'Bandung kota',
  },
  {
    id: 'cikadut',
    name: 'Cikadut - Kota Bandung',
    address: 'Jl. Ah.Nasution no. 11A (cikadut)',
    type: 'CABANG',
    phone: '081296155155',
    mapImage: '/assets/map-cikadut.png',
    region: 'Bandung kota',
  },
  {
    id: 'margacinta',
    name: 'Margacinta - Kota Bandung',
    address: 'Jl. Margacinta no.42 b',
    type: 'CABANG',
    phone: '081222250350',
    mapImage: '/assets/map-margacinta.png',
    region: 'Bandung kota',
  },
  {
    id: 'pasir-impun',
    name: 'Pasir Impun - Kota Bandung',
    address: 'Jl. Tanjung Sari Raya No. 1 Antapani Bandung',
    type: 'CABANG',
    phone: '081220749749',
    mapImage: '/assets/map-pasir-impun.png',
    region: 'Bandung kota',
  },
  {
    id: 'ujung-berung',
    name: 'Ujung Berung - Kota Bandung',
    address: 'Jl. Rumah Sakit no.28/24 Ujung Berung',
    type: 'CABANG',
    phone: '082118040040',
    mapImage: '/assets/map-ujung-berung.png',
    region: 'Bandung kota',
  },
  // Kabupaten Bandung (1)
  {
    id: 'kopo',
    name: 'Kopo - Kabupaten Bandung',
    address: 'Jl. Raya Kopo no.404, Bojongloa Kaler',
    type: 'CABANG',
    phone: '082187338338',
    mapImage: '/assets/map-cibaduyut.png',
    region: 'Kabupaten Bandung',
  },
  // Cimahi (1)
  {
    id: 'cigugur',
    name: 'Cigugur - Kota Cimahi',
    address: 'Jl. Jend. H. Amir Machmud No.62, Cigugur Tengah, Kec. Cimahi Tengah, Kota Cimahi',
    type: 'CABANG',
    phone: '082187338338',
    mapImage: '/assets/map-cigugur.png',
    region: 'Cimahi',
  },
]

export const KontakPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('Bandung kota')

  const filteredOutlets = outlets.filter((outlet) => outlet.region === activeTab)

  return (
    <GradientHero imageSrc="/assets/tv.png" imageAlt="Map Background" containerPadding="pt-[300px]" imagePosition="top">
      {/* Header content */}
      <div className="flex flex-col items-center gap-4 text-center mb-12">
        <h1 className="text-text-primary text-[32px] font-bold font-display leading-tight">
          Temukan Lokasi Outlet<br />dan Hubungi Kami
        </h1>
        <p className="text-text-secondary text-[13px] sm:text-base font-body max-w-[500px]">
          Supaya anda mudah membeli bolu kami.
        </p>

        {/* Stats Count */}
        <div className="flex flex-col items-center mt-2">
          <span className="text-primary text-5xl sm:text-6xl font-bold font-display leading-none">
            11
          </span>
          <span className="text-text-secondary text-[11px] sm:text-[13px] font-semibold font-body border-b border-primary/40 pb-1 mt-1">
            total outlet daerah Bandung sekitar
          </span>
        </div>

        {/* Region Tabs */}
        <FilterTabs
          tabs={[
            { id: 'Bandung kota', label: 'Bandung kota' },
            { id: 'Kabupaten Bandung', label: 'Kabupaten Bandung' },
            { id: 'Cimahi', label: 'Cimahi' },
          ]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          variant="outlet"
        />
      </div>

      {/* Count Header with lines */}
      <div className="flex items-center justify-center gap-4 mb-10 w-full mt-16">
        <div className="h-px bg-border-light/60 flex-grow max-w-[200px]"></div>
        <span className="text-text-secondary text-[13px] font-medium font-body">
          {filteredOutlets.length} outlet ditemukan
        </span>
        <div className="h-px bg-border-light/60 flex-grow max-w-[200px]"></div>
      </div>

      {/* 2-Column Outlet Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredOutlets.map((outlet) => (
          <div
            key={outlet.id}
            className="bg-[#E3C881]/10 rounded-lg border border-border-light/60 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            {/* Map Snapshot — live Google Maps, click to open */}
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(outlet.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buka peta ${outlet.name} di Google Maps`}
              className="block w-full h-[220px] overflow-hidden border-b border-border-light/30 relative group"
            >
              <img
                src={outlet.mapImage}
                alt={`Peta lokasi ${outlet.name}`}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {/* "Buka di Google Maps" overlay on hover */}
              <span className="absolute inset-0 flex items-center justify-center bg-primary/0 text-transparent group-hover:bg-primary/40 group-hover:text-white text-[13px] font-semibold font-body transition-all duration-300">
                Buka di Google Maps ↗
              </span>
            </a>

            {/* Card Detail Section */}
            <div className="p-5 flex flex-col gap-3">
              <h3 className="text-text-primary text-base font-bold font-display leading-tight">
                {outlet.name}
              </h3>
              <p className="text-text-secondary text-[13px] leading-relaxed font-body">
                {outlet.address}
              </p>
            </div>

            {/* Bottom Badge & Phone Bar */}
            <div className="px-5 pb-5 pt-3 border-t border-border-light/20 flex items-center justify-between">
              <span className="bg-text-secondary/5 text-text-secondary text-[11px] font-bold px-3 py-1.5 rounded-md font-body">
                {outlet.type}
              </span>
              {outlet.phone.startsWith('02') ? (
                <a
                  href={`tel:+62${outlet.phone.slice(1)}`}
                  className="text-text-primary text-[13px] font-semibold font-body hover:text-primary transition-colors"
                >
                  {outlet.phone}
                </a>
              ) : (
                <a
                  href={`https://wa.me/62${outlet.phone.slice(1)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-text-primary text-[13px] font-semibold font-body hover:text-primary transition-colors"
                >
                  {outlet.phone}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" className="text-green-600">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.26 8.26 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z"/>
                  </svg>
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </GradientHero>
  )
}
