import { ButtonHTMLAttributes } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'link'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: React.ReactNode
  className?: string
}

const base =
  'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none'

const variants: Record<ButtonVariant, string> = {
  primary: 'px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm',
  secondary: 'px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200',
  ghost: 'px-4 py-2 text-slate-600 hover:bg-slate-100',
  link: 'px-0 py-0 text-indigo-600 hover:underline text-sm font-medium',
}

export function Button({
  variant = 'primary',
  children,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
