interface AlertProps {
  children: React.ReactNode
  variant?: 'warning' | 'info'
  className?: string
}

const variants = {
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  info: 'bg-sky-50 border-sky-200 text-sky-800',
}

export function Alert({ children, variant = 'warning', className = '' }: AlertProps) {
  return (
    <div
      className={`rounded-lg border p-4 text-sm ${variants[variant]} ${className}`}
      role="alert"
    >
      {children}
    </div>
  )
}
