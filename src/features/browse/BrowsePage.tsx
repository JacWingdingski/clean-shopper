import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import ProductCarousel from '../../components/ProductCarousel'

interface Product {
  id: string
  name: string
  brand: string
  category: string
  assessment: 'clean' | 'not-clean' | 'unknown'
}

const CATEGORIES = ['Personal Care', 'Home Cleaning', 'Baby Care', 'Kitchen']

export default function BrowsePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [saved, setSaved] = useState<Set<string>>(new Set())

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from('Clean shopper Products')
        .select('*')

      if (error) {
        setError('Failed to load products.')
        setLoading(false)
        return
      }

      // Map Supabase column names (Title Case) to app shape
      const mapped: Product[] = (data ?? []).map((row: any) => ({
        id: String(row.id ?? row.Name),
        name: row.Name,
        brand: row.Brand,
        category: row.category,
        assessment: row.assessment ?? 'unknown',
      }))

      setProducts(mapped)
      setLoading(false)
    }

    fetchProducts()
  }, [])

  function toggleSave(id: string) {
    setSaved((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <div className="min-h-screen bg-surface-page px-4 py-10 md:px-12">
      <div className="max-w-content mx-auto flex flex-col gap-12">

        {/* Page header */}
        <div>
          <h1 className="text-h2 font-medium text-neutral-800">Browse Products</h1>
          <p className="text-body text-neutral-500 mt-2">
            Explore products by category and see how they score for ingredient safety.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex flex-col gap-12">
            {CATEGORIES.map((cat) => (
              <div key={cat} className="flex flex-col gap-6">
                <div className="h-8 w-40 bg-neutral-100 rounded-md animate-pulse" />
                <div className="flex gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-64 h-64 shrink-0 bg-neutral-100 rounded-lg animate-pulse" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="text-body text-error">{error}</p>
        )}

        {/* Category carousels */}
        {!loading && !error && CATEGORIES.map((category) => {
          const categoryProducts = products.filter((p) => p.category === category)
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
    </div>
  )
}
