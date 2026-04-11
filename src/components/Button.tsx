import { ReactNode } from 'react'

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  disabled?: boolean
  onClick?: () => void
  type?: 'button' | 'submit'
  children: ReactNode
}

const variantClasses = {
  primary: 'bg-primary text-white hover:bg-primary-dark',
  secondary: 'bg-surface-card text-primary border border-primary hover:bg-primary-subtle',
  ghost: 'bg-transparent text-neutral-600 hover:bg-neutral-100',
}

const sizeClasses = {
  sm: 'px-3 py-1 text-small',
  md: 'px-4 py-2 text-body min-h-11',
  lg: 'px-6 py-3 text-body font-medium min-h-11',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  onClick,
  type = 'button',
  children,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center rounded-md transition duration-fast
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${isLoading ? 'opacity-75 cursor-wait' : ''}
        ${disabled && !isLoading ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}
      `}
    >
      {isLoading ? (
        <svg className="w-4 h-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
        </svg>
      ) : children}
    </button>
  )
}
