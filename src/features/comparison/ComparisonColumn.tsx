import type { CompareProduct } from '../../lib/types'
import AssessmentBadge from '../../components/AssessmentBadge'
import Button from '../../components/Button'

interface ComparisonColumnProps {
  product: CompareProduct
  onRemove: () => void
}

export default function ComparisonColumn({ product, onRemove }: ComparisonColumnProps) {
  return (
    <div className="bg-surface-card rounded-lg shadow-sm hover:shadow-md transition-shadow duration-normal flex flex-col overflow-hidden flex-1 min-w-[260px]">

      {/* Product image */}
      <div className="w-full h-40 shrink-0 bg-neutral-100 overflow-hidden flex items-center justify-center">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-neutral-300">
            <rect x="24" y="12" width="32" height="52" rx="4" stroke="currentColor" strokeWidth="2"/>
            <rect x="30" y="8" width="20" height="8" rx="2" stroke="currentColor" strokeWidth="2"/>
            <line x1="30" y1="28" x2="50" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            <line x1="30" y1="36" x2="46" y2="36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        )}
      </div>

      {/* Header info */}
      <div className="px-6 pt-4 pb-3 flex flex-col gap-2 border-b border-neutral-100">
        <h3 className="text-h4 font-medium text-neutral-800 leading-snug">{product.name}</h3>
        <span className="text-small text-neutral-500">{product.brand}</span>
        <AssessmentBadge assessment={product.assessment} size="md" />
        <div className="pt-1">
          <Button variant="ghost" size="sm" onClick={onRemove}>
            ✕ Remove
          </Button>
        </div>
      </div>

    </div>
  )
}
