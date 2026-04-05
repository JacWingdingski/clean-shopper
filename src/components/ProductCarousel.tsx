import { useRef, useState, useEffect } from 'react'
import ProductCard from './ProductCard'

type SafetyScore = 'clean' | 'caution' | 'avoid'

interface Product {
  id: string
  name: string
  score: SafetyScore
  category: string
  description: string
}

interface ProductCarouselProps {
  title: string
  products: Product[]
}

export default function ProductCarousel({ title, products }: ProductCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null)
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
    const cardWidth = el.querySelector('li')?.clientWidth ?? 320
    el.scrollBy({ left: direction === 'left' ? -(cardWidth + 32) : cardWidth + 32, behavior: 'smooth' })
  }

  if (products.length === 0) return null

  return (
    <section className="flex flex-col gap-6">

      {/* Header */}
      <div className="flex items-center justify-between px-4 lg:px-12">
        <h2 className="text-h2 font-normal text-neutral-800 tracking-tight">
          {title}
        </h2>

        {/* Nav buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            disabled={!canScrollLeft}
            aria-label="Scroll left"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-200 bg-surface-card text-neutral-500 shadow-sm transition-all duration-fast ease-default hover:border-neutral-300 hover:text-neutral-800 hover:shadow-md disabled:opacity-30 disabled:cursor-not-allowed disabled:shadow-sm focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            onClick={() => scroll('right')}
            disabled={!canScrollRight}
            aria-label="Scroll right"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-neutral-200 bg-surface-card text-neutral-500 shadow-sm transition-all duration-fast ease-default hover:border-neutral-300 hover:text-neutral-800 hover:shadow-md disabled:opacity-30 disabled:cursor-not-allowed disabled:shadow-sm focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Scroll track */}
      <div
        ref={trackRef}
        className="flex overflow-x-auto scroll-smooth gap-8 px-4 lg:px-12 pb-2 snap-x snap-mandatory scrollbar-hide"
        role="list"
        aria-label={title}
      >
        {products.map((product) => (
          <li
            key={product.id}
            className="list-none shrink-0 w-80 snap-start"
          >
            <ProductCard
              name={product.name}
              score={product.score}
              category={product.category}
              description={product.description}
            />
          </li>
        ))}
      </div>

      {/* Scroll progress dots */}
      {products.length > 1 && (
        <div className="flex justify-center gap-2" aria-hidden="true">
          {products.map((_, i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-neutral-300"
            />
          ))}
        </div>
      )}

    </section>
  )
}
