import { useRef, useState, useEffect } from 'react'
import ProductCard from './ProductCard'

interface Product {
  id: string
  name: string
  brand: string
  category: string
  assessment: 'clean' | 'not-clean' | 'unknown'
}

interface ProductCarouselProps {
  title: string
  products: Product[]
  saved: Set<string>
  onSave: (id: string) => void
  compareIds?: Set<string>
  onCompare?: (product: Product) => void
}

export default function ProductCarousel({ title, products, saved, onSave, compareIds, onCompare }: ProductCarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  function updateScrollState() {
    const el = trackRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 0)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    updateScrollState()
    el.addEventListener('scroll', updateScrollState, { passive: true })
    const ro = new ResizeObserver(updateScrollState)
    ro.observe(el)
    return () => {
      el.removeEventListener('scroll', updateScrollState)
      ro.disconnect()
    }
  }, [products])

  function scroll(direction: 'left' | 'right') {
    const el = trackRef.current
    if (!el) return
    const cardWidth = el.querySelector('li')?.clientWidth ?? 280
    const gap = parseInt(getComputedStyle(el).gap) || 0
    el.scrollBy({ left: direction === 'left' ? -(cardWidth + gap) : cardWidth + gap, behavior: 'smooth' })
  }

  if (products.length === 0) return null

  return (
    <section className="flex flex-col gap-6">

      {/* Section header */}
      <div className="flex items-center justify-between">
        <h2 className="text-h3 font-medium text-neutral-800">{title}</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-neutral-200 bg-surface-card text-neutral-500 shadow-sm transition-all duration-fast hover:border-neutral-300 hover:text-neutral-800 hover:shadow-md disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            aria-label="Scroll right"
            className="w-9 h-9 flex items-center justify-center rounded-full border border-neutral-200 bg-surface-card text-neutral-500 shadow-sm transition-all duration-fast hover:border-neutral-300 hover:text-neutral-800 hover:shadow-md disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Scroll track */}
      <ul
        ref={trackRef}
        className="flex items-stretch overflow-x-auto gap-4 pb-2 snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none' }}
      >
        {products.map((product) => (
          <li key={product.id} className="list-none shrink-0 w-card snap-start flex">
            <ProductCard
              name={product.name}
              brand={product.brand}
              category={product.category}
              assessment={product.assessment}
              isSaved={saved.has(product.id)}
              isInComparison={compareIds?.has(product.id) ?? false}
              onClick={() => {}}
              onSave={() => onSave(product.id)}
              onCompare={onCompare ? () => onCompare(product) : undefined}
            />
          </li>
        ))}
      </ul>

    </section>
  )
}
