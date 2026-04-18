import { useEffect, useState, useRef } from 'react'
import { supabase } from '../../lib/supabase'
import type { User } from '@supabase/supabase-js'
import ProductCard from '../../components/ProductCard'
import EmptyState from '../../components/EmptyState'

interface Product {
  id: string
  name: string
  brand: string
  category: string
  assessment: 'clean' | 'not-clean' | 'unknown'
}

interface FavouritesPageProps {
  user: User | null
  saved: Set<string>
  onSave: (id: string) => void
  compareIds: Set<string>
  onCompare: (product: Product) => void
  onBack: () => void
  onSignOut: () => void
  onFavouritesClick: () => void
}

function mapRow(row: any): Product {
  return {
    id: String(row.id ?? row.Name),
    name: row.Name,
    brand: row.Brand,
    category: row.category,
    assessment: row.assessment ?? 'unknown',
  }
}

export default function FavouritesPage({ user, saved, onSave, compareIds, onCompare, onBack, onSignOut, onFavouritesClick }: FavouritesPageProps) {
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    async function fetchAll() {
      const { data, error } = await supabase.from('Clean shopper Products').select('*')
      if (!error) setAllProducts((data ?? []).map(mapRow))
      setLoading(false)
    }
    fetchAll()
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const favourites = allProducts.filter((p) => saved.has(p.id))

  return (
    <div className="min-h-screen bg-surface-page">

      {/* Top bar */}
      <div className="bg-surface-card border-b border-neutral-200">
        <div className="max-w-content mx-auto px-4 md:px-12 h-14 flex items-center justify-between">
          <button
            onClick={onBack}
            className="text-h4 font-medium text-neutral-800 hover:text-primary transition-colors duration-fast"
          >
            <span className="text-primary">Clean Shopper</span>
          </button>

          {/* Account dropdown */}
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
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-10 md:px-12">
        <div className="max-w-content mx-auto flex flex-col gap-8">

          <div>
            <h1 className="text-h2 font-medium text-neutral-800">My Favourites</h1>
            <p className="text-body text-neutral-500 mt-2">Products you've saved.</p>
          </div>

          {loading && (
            <div className="flex flex-wrap gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-card h-64 shrink-0 bg-neutral-100 rounded-lg animate-pulse" />
              ))}
            </div>
          )}

          {!loading && favourites.length === 0 && (
            <EmptyState
              title="No favourites yet"
              description="Save products by tapping the heart icon on any product card."
            />
          )}

          {!loading && favourites.length > 0 && (
            <div className="flex flex-wrap gap-4">
              {favourites.map((product) => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  brand={product.brand}
                  category={product.category}
                  assessment={product.assessment}
                  isSaved={true}
                  isInComparison={compareIds.has(product.id)}
                  onClick={() => {}}
                  onSave={() => onSave(product.id)}
                  onCompare={() => onCompare(product)}
                />
              ))}
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
