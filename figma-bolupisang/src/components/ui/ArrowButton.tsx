import React from 'react'

interface ArrowButtonProps {
  direction: 'left' | 'right'
  onClick?: () => void
}

export const ArrowButton: React.FC<ArrowButtonProps> = ({ direction, onClick }) => (
  <button
    onClick={onClick}
    className="w-12 h-12 rounded-xl border border-border-light flex items-center justify-center cursor-pointer bg-transparent"
  >
    <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
      <path
        d={direction === 'left' ? 'M7 1L2 6L7 11' : 'M1 1L6 6L1 11'}
        stroke="currentColor"
        className="text-primary"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  </button>
)
