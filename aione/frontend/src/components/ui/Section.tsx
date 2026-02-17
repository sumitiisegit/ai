interface SectionProps {
  title?: string
  children: React.ReactNode
  className?: string
  /** When true, content uses 2-col grid on lg, 1-col on mobile */
  twoCol?: boolean
}

export function Section({ title, children, className = '', twoCol = false }: SectionProps) {
  return (
    <section className={className}>
      {title && (
        <h2 className="text-lg font-semibold text-slate-900 mb-4">{title}</h2>
      )}
      <div
        className={
          twoCol
            ? 'grid grid-cols-1 lg:grid-cols-2 gap-6'
            : ''
        }
      >
        {children}
      </div>
    </section>
  )
}
