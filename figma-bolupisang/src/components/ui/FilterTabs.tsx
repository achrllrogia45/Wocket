import React from 'react'

interface Tab {
  id: string
  label: string
}

interface FilterTabsProps {
  tabs: Tab[]
  activeTab: string
  onTabChange: (id: string) => void
  variant?: 'default' | 'outlet'
}

export const FilterTabs: React.FC<FilterTabsProps> = ({ tabs, activeTab, onTabChange, variant = 'default' }) => (
  <div className="flex flex-wrap items-center justify-center gap-3">
    {tabs.map((tab) => (
      <button
        key={tab.id}
        onClick={() => onTabChange(tab.id)}
        className={`px-6 py-2 rounded-full text-[11px] sm:text-[13px] font-medium font-body transition-all duration-200 border cursor-pointer ${
          activeTab === tab.id
            ? 'bg-accent text-badge-brown border-accent font-semibold shadow-sm'
            : variant === 'outlet'
              ? 'bg-bg-footer/80 text-text-secondary border-border-light hover:bg-bg-cream/50'
              : 'bg-accent/5 text-text-secondary border-border-light hover:bg-accent/20'
        }`}
      >
        {tab.label}
      </button>
    ))}
  </div>
)
