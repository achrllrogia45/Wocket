import React from 'react'

interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary'
  onClick?: () => void
  className?: string
  style?: React.CSSProperties
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  onClick,
  className = '',
  style
}) => {
  const isPrimary = variant === 'primary'

  return (
    <button
      onClick={onClick}
      className={`text-[11px] font-semibold px-5 py-2.5 rounded-sm cursor-pointer font-body transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${
        isPrimary
          ? 'bg-accent text-badge-brown border-none hover:brightness-95 hover:shadow-md'
          : 'bg-transparent text-brown border border-brown border-solid hover:bg-brown/5 hover:border-brown/60'
      } ${className}`}
      style={style}
    >
      {children}
    </button>
  )
}
