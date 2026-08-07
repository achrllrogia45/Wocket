import React, { useState } from 'react'
import { GradientHero } from './GradientHero'
import { FilterTabs } from './FilterTabs'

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
    <GradientHero imageSrc="/assets/map-sketch.png" imageAlt="Map Background" containerPadding="pt-[280px]">
      {/* Header content */}
      <div className="flex flex-col items-center gap-4 text-center mb-12">
        <h1 className="text-text-primary text-3xl sm:text-4xl md:text-[42px] font-bold font-display leading-tight">
          Temukan Lokasi Outlet<br />dan Hubungi Kami
        </h1>
        <p className="text-text-secondary text-sm sm:text-base font-body max-w-[500px]">
          Supaya anda mudah membeli bolu kami.
        </p>

        {/* Stats Count */}
        <div className="flex flex-col items-center mt-2">
          <span className="text-primary text-5xl sm:text-6xl font-bold font-display leading-none">
            11
          </span>
          <span className="text-text-secondary text-xs sm:text-sm font-semibold font-body border-b border-primary/40 pb-1 mt-1">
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
        <span className="text-text-secondary text-sm font-medium font-body">
          {filteredOutlets.length} outlet ditemukan
        </span>
        <div className="h-px bg-border-light/60 flex-grow max-w-[200px]"></div>
      </div>

      {/* 2-Column Outlet Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredOutlets.map((outlet) => (
          <div
            key={outlet.id}
            className="bg-[#E3C881]/10 rounded-lg border border-border-light/60 overflow-hidden flex flex-col justify-between"
          >
            {/* Map Snapshot */}
            <div className="w-full h-[220px] overflow-hidden border-b border-border-light/30">
              <img
                src={outlet.mapImage}
                alt={`Peta lokasi ${outlet.name}`}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Card Detail Section */}
            <div className="p-5 flex flex-col gap-3">
              <h3 className="text-text-primary text-[17px] font-bold font-display leading-tight">
                {outlet.name}
              </h3>
              <p className="text-text-secondary text-xs sm:text-[13px] leading-relaxed font-body">
                {outlet.address}
              </p>
            </div>

            {/* Bottom Badge & Phone Bar */}
            <div className="px-5 pb-5 pt-3 border-t border-border-light/20 flex items-center justify-between">
              <span className="bg-text-secondary/5 text-text-secondary text-[11px] font-bold px-3 py-1.5 rounded-md font-body">
                {outlet.type}
              </span>
              <span className="text-text-primary text-sm font-semibold font-body">
                {outlet.phone}
              </span>
            </div>
          </div>
        ))}
      </div>
    </GradientHero>
  )
}
