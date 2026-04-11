import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import SearchBar from '../../components/SearchBar'
import ProductCard from '../../components/ProductCard'
import ProductCarousel from '../../components/ProductCarousel'
import EmptyState from '../../components/EmptyState'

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

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [allProducts, setAllProducts] = useState<Product[]>([])
  const [results, setResults] = useState<Product[]>([])
  const [browsing, setBrowsing] = useState(true) // true = show all, false = show search results
  const [searching, setSearching] = useState(false)
  const [loadingAll, setLoadingAll] = useState(true)
  const [searchError, setSearchError] = useState(false)
  const [saved, setSaved] = useState<Set<string>>(new Set())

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

  async function handleSearch() {
    const trimmed = query.trim()

    // Empty query — go back to browse view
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

  // Clear search and return to browse view when input is cleared
  function handleQueryChange(value: string) {
    setQuery(value)
    if (!value.trim()) {
      setBrowsing(true)
      setResults([])
      setSearchError(false)
    }
  }

  function toggleSave(id: string) {
    setSaved((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const showEmpty = !browsing && !searching && !searchError && results.length === 0

  return (
    <div className="min-h-screen bg-surface-page px-4 py-10 md:px-12">
      <div className="max-w-content mx-auto flex flex-col gap-10">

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

        {/* Search loading skeleton */}
        {searching && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-neutral-100 rounded-lg animate-pulse" />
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
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {results.map((product) => (
                <ProductCard
                  key={product.id}
                  name={product.name}
                  brand={product.brand}
                  category={product.category}
                  assessment={product.assessment}
                  isSaved={saved.has(product.id)}
                  onClick={() => {}}
                  onSave={() => toggleSave(product.id)}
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

        {/* Browse all — shown when no active search */}
        {browsing && (
          <>
            {/* Browse loading skeleton */}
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

            {/* Category carousels */}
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
                      onSave={toggleSave}
                    />
                  )
                })}
              </div>
            )}
          </>
        )}

      </div>
    </div>
  )
}
