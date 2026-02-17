interface CardProps {
  children: React.ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const paddingMap = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
}

export function Card({ children, className = '', padding = 'md' }: CardProps) {
  return (
    <div
      className={`bg-white rounded-xl border border-slate-200 shadow-sm ${paddingMap[padding]} ${className}`}
    >
      {children}
    </div>
  )
}

interface CardTitleProps {
  children: React.ReactNode
  className?: string
}

export function CardTitle({ children, className = '' }: CardTitleProps) {
  return <h3 className={`font-semibold text-slate-900 ${className}`}>{children}</h3>
}

interface CardDescriptionProps {
  children: React.ReactNode
  className?: string
}

export function CardDescription({ children, className = '' }: CardDescriptionProps) {
  return <p className={`text-sm text-slate-600 mt-1 ${className}`}>{children}</p>
}

interface CardMetaProps {
  children: React.ReactNode
  className?: string
}

export function CardMeta({ children, className = '' }: CardMetaProps) {
  return <p className={`text-xs text-slate-500 ${className}`}>{children}</p>
}

interface CardActionProps {
  children: React.ReactNode
  className?: string
}

export function CardAction({ children, className = '' }: CardActionProps) {
  return <div className={`mt-3 ${className}`}>{children}</div>
}
