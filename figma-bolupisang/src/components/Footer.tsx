import React from 'react'

interface FooterProps {
  onPageChange: (page: string) => void
}

export const Footer: React.FC<FooterProps> = ({ onPageChange }) => {
  return (
    <footer className="px-4 sm:px-10 bg-bg-footer border-t border-border-light">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center py-[60px]">
        {/* Brand name */}
        <div
          className="text-primary text-2xl font-bold mb-2 font-display cursor-pointer"
          onClick={() => onPageChange('home')}
        >
          Bolu Pisang Bu Wita
        </div>

        {/* Footer links - single row */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mb-6 mt-1">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary text-sm font-body hover:text-primary transition-colors"
          >
            Instagram
          </a>
          <button
            onClick={() => onPageChange('kontak')}
            className="text-text-secondary text-sm font-body hover:text-primary transition-colors cursor-pointer bg-transparent border-none"
          >
            Lokasi Outlet
          </button>
          <button
            onClick={() => onPageChange('katalog')}
            className="text-text-secondary text-sm font-body hover:text-primary transition-colors cursor-pointer bg-transparent border-none"
          >
            Katalog
          </button>
          <button
            onClick={() => onPageChange('profile')}
            className="text-text-secondary text-sm font-body hover:text-primary transition-colors cursor-pointer bg-transparent border-none"
          >
            Profil
          </button>
        </div>

        {/* Divider */}
        <div className="w-[448px] max-w-full h-px mb-4 bg-border-light" />

        {/* Copyright */}
        <div className="text-center text-brown text-[13px] leading-[1.6] font-body">
          &copy; 2025 Bolu Pisang Bu Wita<br />
          Pilihan untuk Kehangatan
        </div>
      </div>
    </footer>
  )
}
