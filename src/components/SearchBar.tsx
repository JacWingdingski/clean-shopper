import { useState, useRef } from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  placeholder?: string
  isLoading?: boolean
}

export default function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Search products, brands, or ingredients…',
  isLoading = false,
}: SearchBarProps) {
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') onSubmit()
  }

  return (
    <div
      className={`flex items-center bg-surface-card border rounded-md transition-all duration-fast ${
        focused
          ? 'border-transparent ring-2 ring-primary ring-offset-2'
          : 'border-neutral-200'
      } ${isLoading ? 'opacity-50 pointer-events-none' : ''}`}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Search icon */}
      <span className="pl-4 text-neutral-400 shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
      </span>

      {/* Input */}
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        disabled={isLoading}
        className="flex-1 px-4 py-3 text-body text-neutral-700 placeholder:text-neutral-400 bg-transparent outline-none"
      />

      {/* Submit button */}
      <div className="pr-2">
        <button
          onClick={onSubmit}
          disabled={isLoading || !value.trim()}
          className="px-4 py-2 bg-primary text-white text-small font-medium rounded-md transition-colors duration-fast hover:bg-primary-dark disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <svg className="w-4 h-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
          ) : (
            'Search'
          )}
        </button>
      </div>
    </div>
  )
}
