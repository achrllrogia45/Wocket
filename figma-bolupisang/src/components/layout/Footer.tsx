import React from 'react'
import { Link } from 'react-router-dom'

export const Footer: React.FC = () => {
  return (
    <footer className="px-4 sm:px-10 bg-bg-footer border-t border-border-light">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center py-[60px]">
        {/* Brand name */}
        <Link to="/" className="text-primary text-[24px] font-bold mb-2 font-display cursor-pointer">
          Bolu Pisang Bu Wita
        </Link>

        {/* Footer links - single row */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 mb-6 mt-1">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary text-[13px] font-body hover:text-primary transition-colors"
          >
            Instagram
          </a>
          <Link
            to="/kontak"
            className="text-text-secondary text-[13px] font-body hover:text-primary transition-colors"
          >
            Lokasi Outlet
          </Link>
          <Link
            to="/katalog"
            className="text-text-secondary text-[13px] font-body hover:text-primary transition-colors"
          >
            Katalog
          </Link>
          <Link
            to="/profil"
            className="text-text-secondary text-[13px] font-body hover:text-primary transition-colors"
          >
            Profil
          </Link>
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
