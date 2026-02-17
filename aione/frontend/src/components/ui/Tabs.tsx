interface TabsProps {
  tabs: string[]
  activeIndex: number
  onSelect: (index: number) => void
  className?: string
}

export function Tabs({ tabs, activeIndex, onSelect, className = '' }: TabsProps) {
  return (
    <div className={`flex flex-wrap gap-2 border-b border-slate-200 pb-4 ${className}`}>
      {tabs.map((tab, i) => (
        <button
          key={tab}
          type="button"
          onClick={() => onSelect(i)}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
            i === activeIndex
              ? 'bg-indigo-100 text-indigo-700'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  )
}
