import { useEffect, useState } from 'react'
import type { CompareProduct } from '../lib/types'
import Button from './Button'

interface CompareBarProps {
  selected: CompareProduct[]
  onRemove: (id: string) => void
  onCompare: () => void
  onClear: () => void
}

const MAX_SLOTS = 3

export default function CompareBar({ selected, onRemove, onCompare, onClear }: CompareBarProps) {
  const [visible, setVisible] = useState(false)

  // Slide up on mount
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10)
    return () => clearTimeout(t)
  }, [])

  const emptySlots = MAX_SLOTS - selected.length

  return (
    <div
      className={`
        fixed bottom-0 left-0 right-0 z-50
        bg-surface-card border-t border-neutral-200 shadow-lg
        transition-transform duration-normal ease-out
        ${visible ? 'translate-y-0' : 'translate-y-full'}
      `}
    >
      <div className="max-w-content mx-auto px-4 md:px-12 py-4 flex items-center justify-between gap-6">

        {/* Slots */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {selected.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-2 bg-primary-subtle px-3 py-2 rounded-lg shrink-0 max-w-[180px]"
            >
              <span className="text-small font-medium text-primary-dark truncate">
                {product.name}
              </span>
              <button
                onClick={() => onRemove(product.id)}
                aria-label={`Remove ${product.name} from comparison`}
                className="text-neutral-500 hover:text-error transition-colors duration-fast shrink-0"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}

          {/* Empty placeholder slots */}
          {Array.from({ length: emptySlots }).map((_, i) => (
            <div
              key={`empty-${i}`}
              className="flex items-center justify-center px-3 py-2 rounded-lg border border-dashed border-neutral-300 min-w-[120px] h-10"
            >
              <span className="text-caption text-neutral-400">Add product</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <Button variant="ghost" size="sm" onClick={onClear}>
            Clear all
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={onCompare}
            disabled={selected.length < 2}
          >
            Compare now ({selected.length})
          </Button>
        </div>

      </div>
    </div>
  )
}
