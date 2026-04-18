import { useRef, useState } from 'react'
import type { User } from '@supabase/supabase-js'
import type { CompareProduct } from '../../lib/types'
import ComparisonColumn from './ComparisonColumn'
import AssessmentBadge from '../../components/AssessmentBadge'
import IngredientBadge from '../../components/IngredientBadge'
import EmptyState from '../../components/EmptyState'
import Button from '../../components/Button'

interface ComparisonViewProps {
  products: CompareProduct[]
  user: User | null
  onRemove: (id: string) => void
  onClear: () => void
  onBack: () => void
  onSignOut: () => void
  onFavouritesClick: () => void
}

export default function ComparisonView({
  products,
  user,
  onRemove,
  onClear,
  onBack,
  onSignOut,
  onFavouritesClick,
}: ComparisonViewProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  function handleClearAndBack() {
    onClear()
    onBack()
  }

  const hasEnough = products.length >= 2

  return (
    <div className="min-h-screen bg-surface-page">

      {/* Top bar */}
      <div className="bg-surface-card border-b border-neutral-200">
        <div className="max-w-content mx-auto px-4 md:px-12 h-14 flex items-center justify-between">
          <button
            onClick={onBack}
            className="text-h4 font-medium text-primary hover:text-primary-dark transition-colors duration-fast"
          >
            Clean Shopper
          </button>

          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 px-4 py-2 text-small font-medium text-primary border border-primary rounded-md hover:bg-primary-subtle transition-colors duration-fast"
              >
                My account
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
              {menuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-surface-card border border-neutral-200 rounded-md shadow-md z-10 overflow-hidden">
                  <button
                    onClick={() => { setMenuOpen(false); onFavouritesClick() }}
                    className="w-full text-left px-4 py-3 text-small text-neutral-700 hover:bg-neutral-100 transition-colors duration-fast"
                  >
                    My favourites
                  </button>
                  <button
                    onClick={() => { setMenuOpen(false); onSignOut() }}
                    className="w-full text-left px-4 py-3 text-small text-error hover:bg-neutral-100 transition-colors duration-fast border-t border-neutral-100"
                  >
                    Log out
                  </button>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>

      <div className="py-10">
        <div className="max-w-content mx-auto px-4 md:px-12 flex flex-col gap-8">

          {/* Page header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-h2 font-medium text-neutral-800">Compare Products</h1>
              <p className="text-body text-neutral-500 mt-2">
                {hasEnough
                  ? `Comparing ${products.length} product${products.length > 1 ? 's' : ''}`
                  : 'Select at least 2 products to compare'}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={handleClearAndBack}>
                ← Back
              </Button>
              {hasEnough && (
                <Button variant="ghost" size="sm" onClick={onClear}>
                  Clear all
                </Button>
              )}
            </div>
          </div>

          {/* Empty state */}
          {!hasEnough && (
            <EmptyState
              title="Select at least 2 products to compare"
              description="Head back to search and tap the compare icon on any product card."
              action={
                <Button variant="primary" onClick={onBack}>
                  Back to search
                </Button>
              }
            />
          )}

          {/* Comparison table */}
          {hasEnough && (
            <div className="overflow-x-auto">
              <div className="min-w-max">

                {/* Column headers */}
                <div className="flex gap-4 pb-6">
                  {/* Label column spacer */}
                  <div className="w-40 shrink-0" />
                  {/* Product columns */}
                  {products.map((product) => (
                    <ComparisonColumn
                      key={product.id}
                      product={product}
                      onRemove={() => onRemove(product.id)}
                    />
                  ))}
                </div>

                {/* Row: Assessment */}
                <CompareRow label="Assessment">
                  {products.map((p) => (
                    <div key={p.id} className={`flex-1 min-w-[260px] px-6 py-4 border-b border-neutral-100 ${p.assessment === 'clean' ? 'bg-primary-subtle/30' : ''}`}>
                      <AssessmentBadge assessment={p.assessment} size="md" />
                    </div>
                  ))}
                </CompareRow>

                {/* Row: Category */}
                <CompareRow label="Category">
                  {products.map((p) => (
                    <div key={p.id} className="flex-1 min-w-[260px] px-6 py-4 border-b border-neutral-100">
                      <span className="text-body text-neutral-700">{p.category}</span>
                    </div>
                  ))}
                </CompareRow>

                {/* Row: Brand */}
                <CompareRow label="Brand">
                  {products.map((p) => (
                    <div key={p.id} className="flex-1 min-w-[260px] px-6 py-4 border-b border-neutral-100">
                      <span className="text-body text-neutral-700">{p.brand}</span>
                    </div>
                  ))}
                </CompareRow>

                {/* Row: Total ingredients */}
                <CompareRow label="Total ingredients">
                  {products.map((p) => (
                    <div key={p.id} className="flex-1 min-w-[260px] px-6 py-4 border-b border-neutral-100">
                      <span className="text-body text-neutral-700 font-medium">{p.ingredients.length}</span>
                    </div>
                  ))}
                </CompareRow>

                {/* Row: Hazardous ingredients */}
                <CompareRow label="Hazardous ingredients">
                  {products.map((p) => {
                    const count = p.ingredients.filter((i) => i.rating === 'hazardous').length
                    return (
                      <div
                        key={p.id}
                        className={`flex-1 min-w-[260px] px-6 py-4 border-b border-neutral-100 ${count > 0 ? 'bg-error/10' : ''}`}
                      >
                        <span className={`text-body font-medium ${count > 0 ? 'text-error' : 'text-neutral-700'}`}>
                          {count}
                        </span>
                      </div>
                    )
                  })}
                </CompareRow>

                {/* Row: Moderate concern */}
                <CompareRow label="Moderate concern">
                  {products.map((p) => {
                    const count = p.ingredients.filter((i) => i.rating === 'moderate').length
                    return (
                      <div
                        key={p.id}
                        className={`flex-1 min-w-[260px] px-6 py-4 border-b border-neutral-100 ${count > 0 ? 'bg-warning/10' : ''}`}
                      >
                        <span className={`text-body font-medium ${count > 0 ? 'text-warning' : 'text-neutral-700'}`}>
                          {count}
                        </span>
                      </div>
                    )
                  })}
                </CompareRow>

                {/* Row: Top ingredients */}
                <CompareRow label="Top ingredients">
                  {products.map((p) => (
                    <div key={p.id} className="flex-1 min-w-[260px] px-6 py-4 border-b border-neutral-100">
                      <div className="flex flex-wrap gap-2">
                        {p.ingredients.slice(0, 5).map((ing, i) => (
                          <IngredientBadge
                            key={i}
                            name={ing.name}
                            rating={ing.rating}
                            score={ing.score}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </CompareRow>

              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

// Row layout helper — label column on the left, product cells to the right
function CompareRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="w-40 shrink-0 px-6 py-4 bg-surface-secondary flex items-start border-b border-neutral-100">
        <span className="text-small text-neutral-500 font-medium">{label}</span>
      </div>
      {children}
    </div>
  )
}
