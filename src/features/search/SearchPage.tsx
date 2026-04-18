import { useEffect, useState, useRef } from 'react'
import { supabase } from '../../lib/supabase'
import type { User } from '@supabase/supabase-js'
import SearchBar from '../../components/SearchBar'
import ProductCard from '../../components/ProductCard'
import ProductCarousel from '../../components/ProductCarousel'
import EmptyState from '../../components/EmptyState'

interface SearchPageProps {
  user: User | null
  saved: Set<string>
  onSave: (id: string) => void
  compareIds: Set<string>
  onCompare: (product: Product) => void
  onSignInClick: () => void
  onSignOut: () => void
  onFavouritesClick: () => void
}

interface Product {
  id: string
  name: string
  brand: string
  category: string
  assessment: 'clean' | 'not-clean' | 'unknown'
}

const CATEGORIES = ['Personal Care', 'Home Cleaning', 'Baby Care', 'Kitchen']

function mapRow(row: any): Product {
  return {
    id: String(row.id ?? row.Name),
    name: row.Name,
    brand: row.Brand,
    category: row.category,
    assessment: row.assessment ?? 'unknown',
  }
}

export default function SearchPage({ user, saved, onSave, compareIds, onCompare, onSignInClick, onSignOut, onFavouritesClick }: SearchPageProps) {
  const [query, setQuery] = useState('')
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [results, setResults] = useState<Product[]>([])
  const [browsing, setBrowsing] = useState(true)
  const [searching, setSearching] = useState(false)
  const [loadingAll, setLoadingAll] = useState(true)
  const [searchError, setSearchError] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Fetch all products on mount
  useEffect(() => {
    async function fetchAll() {
      const { data, error } = await supabase
        .from('Clean shopper Products')
        .select('*')
      if (!error) setAllProducts((data ?? []).map(mapRow))
      setLoadingAll(false)
    }
    fetchAll()
  }, [])

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  async function handleSearch() {
    const trimmed = query.trim()
    if (!trimmed) {
      setBrowsing(true)
      setResults([])
      return
    }
    setSearching(true)
    setBrowsing(false)
    setSearchError(false)

    const { data, error } = await supabase
      .from('Clean shopper Products')
      .select('*')
      .or(`Name.ilike.%${trimmed}%,Brand.ilike.%${trimmed}%,description.ilike.%${trimmed}%`)

    if (error) {
      setSearchError(true)
      setSearching(false)
      return
    }

    setResults((data ?? []).map(mapRow))
    setSearching(false)
  }

  function handleQueryChange(value: string) {
    setQuery(value)
    if (!value.trim()) {
      setBrowsing(true)
      setResults([])
      setSearchError(false)
    }
  }

  const showEmpty = !browsing && !searching && !searchError && results.length === 0

  return (
    <div className="min-h-screen bg-surface-page">

      {/* Top bar */}
      <div className="bg-surface-card border-b border-neutral-200">
        <div className="max-w-content mx-auto px-4 md:px-12 h-14 flex items-center justify-between">
          <span className="text-h4 font-medium text-primary">Clean Shopper</span>

          {user ? (
            // Signed in — account dropdown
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
          ) : (
            // Signed out — sign in button
            <button
              onClick={onSignInClick}
              className="px-4 py-2 text-small font-medium text-primary border border-primary rounded-md hover:bg-primary-subtle transition-colors duration-fast"
            >
              Sign in
            </button>
          )}
        </div>
      </div>

      <div className="py-10">
        <div className="max-w-content mx-auto px-4 md:px-12 flex flex-col gap-10">

          {/* Page header */}
          <div>
            <h1 className="text-h2 font-medium text-neutral-800">Search Products</h1>
            <p className="text-body text-neutral-500 mt-2">
              Search by product name, brand, or keyword to see how it scores.
            </p>
          </div>

          {/* Search bar */}
          <SearchBar
            value={query}
            onChange={handleQueryChange}
            onSubmit={handleSearch}
            isLoading={searching}
          />

          {/* Search loading */}
          {searching && (
            <div className="flex flex-wrap gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-card h-64 shrink-0 bg-neutral-100 rounded-lg animate-pulse" />
              ))}
            </div>
          )}

          {/* Search results */}
          {!browsing && !searching && !searchError && results.length > 0 && (
            <div className="flex flex-col gap-6">
              <p className="text-small text-neutral-500">
                {results.length} result{results.length !== 1 ? 's' : ''} for{' '}
                <span className="font-medium text-neutral-700">"{query}"</span>
              </p>
              <div className="flex flex-wrap gap-4">
                {results.map((product) => (
                  <ProductCard
                    key={product.id}
                    name={product.name}
                    brand={product.brand}
                    category={product.category}
                    assessment={product.assessment}
                    isSaved={saved.has(product.id)}
                    isInComparison={compareIds.has(product.id)}
                    onClick={() => {}}
                    onSave={() => onSave(product.id)}
                    onCompare={() => onCompare(product)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* No results */}
          {showEmpty && (
            <EmptyState
              title="No results found"
              description={`Nothing matched "${query}". Try a different name or brand.`}
            />
          )}

          {/* Error */}
          {searchError && (
            <EmptyState
              title="Something went wrong"
              description="We couldn't complete your search. Please try again."
            />
          )}

          {/* Browse all */}
          {browsing && (
            <>
              {loadingAll && (
                <div className="flex flex-col gap-12">
                  {CATEGORIES.map((cat) => (
                    <div key={cat} className="flex flex-col gap-6">
                      <div className="h-8 w-40 bg-neutral-100 rounded-md animate-pulse" />
                      <div className="flex gap-4">
                        {[1, 2, 3].map((i) => (
                          <div key={i} className="w-64 h-64 shrink-0 bg-neutral-100 rounded-lg animate-pulse" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {!loadingAll && (
                <div className="flex flex-col gap-12">
                  {CATEGORIES.map((category) => {
                    const categoryProducts = allProducts.filter((p) => p.category === category)
                    if (categoryProducts.length === 0) return null
                    return (
                      <ProductCarousel
                        key={category}
                        title={category}
                        products={categoryProducts}
                        saved={saved}
                        onSave={onSave}
                        compareIds={compareIds}
                        onCompare={onCompare}
                      />
                    )
                  })}
                </div>
              )}
            </>
          )}

        </div>
      </div>
    </div>
  )
}
