import React, { useState } from 'react'

interface HeaderProps {
  currentPage: string
  onPageChange: (page: string) => void
}

const navLinks = [
  { label: 'Beranda', id: 'home' },
  { label: 'Katalog', id: 'katalog' },
  { label: 'Profil', id: 'profile' },
  { label: 'Kontak', id: 'kontak' },
]

export const Header: React.FC<HeaderProps> = ({ currentPage, onPageChange }) => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 h-[76px] flex items-center bg-bg-cream shadow-sm">
      <div className="flex items-center w-full max-w-[1440px] mx-auto px-4 sm:px-10 h-full relative">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onPageChange('home')}>
          <img src="/assets/logo-bolupisang.svg" alt="Bolu Pisang Bu Wita" className="h-[57px] w-auto" />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:absolute md:left-1/2 md:-translate-x-1/2 md:flex items-center gap-8 lg:gap-12">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onPageChange(link.id)}
              className={`text-sm font-body transition-all duration-200 pb-1 cursor-pointer bg-transparent border-none ${
                currentPage === link.id
                  ? 'text-primary font-semibold border-b-2 border-primary'
                  : 'text-text-secondary font-normal border-b-2 border-transparent hover:text-primary'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden ml-auto text-primary text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu dropdown */}
      {menuOpen && (
        <div className="md:hidden absolute top-[76px] left-0 w-full flex flex-col items-center gap-4 py-6 shadow-lg z-50 bg-bg-cream border-t border-border-light">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                onPageChange(link.id)
                setMenuOpen(false)
              }}
              className={`text-sm font-body transition-all duration-200 cursor-pointer bg-transparent border-none py-1.5 w-full text-center ${
                currentPage === link.id
                  ? 'text-primary font-semibold bg-bg-cream'
                  : 'text-text-secondary font-normal hover:text-primary'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
