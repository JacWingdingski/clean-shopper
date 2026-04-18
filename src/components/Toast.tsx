import { useEffect } from 'react'

interface ToastProps {
  message: string
  type?: 'success' | 'error' | 'info'
  duration?: number
  onDismiss: () => void
}

const typeClasses = {
  success: 'bg-primary-subtle text-primary-dark',
  error:   'bg-error/10 text-error',
  info:    'bg-info/10 text-info',
}

export default function Toast({ message, type = 'success', duration = 3000, onDismiss }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, duration)
    return () => clearTimeout(timer)
  }, [duration, onDismiss])

  return (
    <div
      className={`
        fixed bottom-8 left-1/2 -translate-x-1/2 z-[60]
        ${typeClasses[type]}
        rounded-md shadow-md px-6 py-3
        flex items-center gap-3
        transition-opacity duration-normal
      `}
      role="status"
      aria-live="polite"
    >
      <span className="text-small font-medium whitespace-nowrap">{message}</span>
      <button
        onClick={onDismiss}
        aria-label="Dismiss"
        className="opacity-60 hover:opacity-100 transition-opacity duration-fast"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  )
}
