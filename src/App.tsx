import { useEffect, useRef, useState } from 'react'
import { supabase } from './lib/supabase'
import type { User } from '@supabase/supabase-js'
import SignInPage from './features/auth/SignInPage'
import SignUpPage from './features/auth/SignUpPage'
import SearchPage from './features/search/SearchPage'
import FavouritesPage from './features/favourites/FavouritesPage'
import ComparisonView from './features/comparison/ComparisonView'
import CompareBar from './components/CompareBar'
import Toast from './components/Toast'
import type { CompareProduct, Ingredient } from './lib/types'

type View = 'app' | 'signin' | 'signup' | 'favourites' | 'compare'

function getMockIngredients(assessment: 'clean' | 'not-clean' | 'unknown'): Ingredient[] {
  if (assessment === 'clean') {
    return [
      { name: 'Water', rating: 'safe', score: 1 },
      { name: 'Glycerin', rating: 'safe', score: 2 },
      { name: 'Aloe Vera', rating: 'safe', score: 1 },
      { name: 'Citric Acid', rating: 'safe', score: 2 },
      { name: 'Tocopherol', rating: 'safe', score: 2 },
    ]
  }
  if (assessment === 'not-clean') {
    return [
      { name: 'Sodium Lauryl Sulfate', rating: 'hazardous', score: 8 },
      { name: 'Fragrance', rating: 'hazardous', score: 8 },
      { name: 'Propylene Glycol', rating: 'moderate', score: 4 },
      { name: 'Methylparaben', rating: 'moderate', score: 5 },
      { name: 'Water', rating: 'safe', score: 1 },
    ]
  }
  return [
    { name: 'Water', rating: 'safe', score: 1 },
    { name: 'Unknown Compound A', rating: 'unknown' },
    { name: 'Unknown Compound B', rating: 'unknown' },
    { name: 'Fragrance', rating: 'moderate', score: 5 },
    { name: 'Preservative X', rating: 'unknown' },
  ]
}

const INACTIVITY_LIMIT = 24 * 60 * 60 * 1000 // 24 hours in ms
const ACTIVITY_KEY = 'cs_last_activity'

function recordActivity() {
  localStorage.setItem(ACTIVITY_KEY, Date.now().toString())
}

function isSessionExpired(): boolean {
  const last = localStorage.getItem(ACTIVITY_KEY)
  if (!last) return false
  return Date.now() - parseInt(last) > INACTIVITY_LIMIT
}

export default function App() {
  const [view, setView] = useState<View>('app')
  const [user, setUser] = useState<User | null>(null)
  const [saved, setSaved] = useState<Set<string>>(new Set())
  const [compareList, setCompareList] = useState<CompareProduct[]>([])
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null)
  const activityListenersAdded = useRef(false)

  const compareIds = new Set(compareList.map((p) => p.id))

  function showToast(message: string, type: 'success' | 'error' | 'info' = 'info') {
    setToast({ message, type })
  }

  function handleAddToCompare(product: { id: string; name: string; brand: string; category: string; assessment: 'clean' | 'not-clean' | 'unknown' }) {
    const isAlreadyAdded = compareList.some((p) => p.id === product.id)
    if (isAlreadyAdded) {
      setCompareList((prev) => prev.filter((p) => p.id !== product.id))
      return
    }
    if (compareList.length >= 3) {
      showToast('You can compare up to 3 products at a time.', 'info')
      return
    }
    const compareProduct: CompareProduct = {
      ...product,
      ingredients: getMockIngredients(product.assessment),
    }
    setCompareList((prev) => [...prev, compareProduct])
  }

  function handleRemoveFromCompare(id: string) {
    setCompareList((prev) => prev.filter((p) => p.id !== id))
  }

  function handleClearCompare() {
    setCompareList([])
  }

  // Restore session and check inactivity on mount
  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      const sessionUser = data.session?.user ?? null

      if (sessionUser && isSessionExpired()) {
        // 24h of inactivity — sign out silently
        await supabase.auth.signOut()
        localStorage.removeItem(ACTIVITY_KEY)
        setUser(null)
      } else {
        setUser(sessionUser)
        if (sessionUser) recordActivity()
      }
    })

    // Listen for auth changes (sign in / sign out / token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      if (session?.user) recordActivity()
    })

    return () => subscription.unsubscribe()
  }, [])

  // Track user activity — update timestamp on any interaction
  useEffect(() => {
    if (activityListenersAdded.current) return
    activityListenersAdded.current = true

    const events = ['mousedown', 'keydown', 'scroll', 'touchstart']
    const handler = () => { if (user) recordActivity() }
    events.forEach((e) => window.addEventListener(e, handler, { passive: true }))
    return () => events.forEach((e) => window.removeEventListener(e, handler))
  }, [user])

  function toggleSave(id: string) {
    setSaved((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  async function handleSignOut() {
    await supabase.auth.signOut()
    localStorage.removeItem(ACTIVITY_KEY)
    setUser(null)
    setView('app')
  }

  if (view === 'signin') {
    return (
      <SignInPage
        onNavigateToSignUp={() => setView('signup')}
        onSignIn={() => { recordActivity(); setView('app') }}
        onBack={() => setView('app')}
      />
    )
  }

  if (view === 'signup') {
    return (
      <SignUpPage
        onNavigateToSignIn={() => setView('signin')}
        onBack={() => setView('app')}
      />
    )
  }

  if (view === 'favourites') {
    return (
      <>
        <FavouritesPage
          user={user}
          saved={saved}
          onSave={toggleSave}
          compareIds={compareIds}
          onCompare={handleAddToCompare}
          onBack={() => setView('app')}
          onSignOut={handleSignOut}
          onFavouritesClick={() => setView('favourites')}
        />
        {compareList.length > 0 && (
          <CompareBar
            selected={compareList}
            onRemove={handleRemoveFromCompare}
            onCompare={() => setView('compare')}
            onClear={handleClearCompare}
          />
        )}
        {toast && (
          <Toast message={toast.message} type={toast.type} onDismiss={() => setToast(null)} />
        )}
      </>
    )
  }

  if (view === 'compare') {
    return (
      <ComparisonView
        products={compareList}
        user={user}
        onRemove={handleRemoveFromCompare}
        onClear={handleClearCompare}
        onBack={() => setView('app')}
        onSignOut={handleSignOut}
        onFavouritesClick={() => setView('favourites')}
      />
    )
  }

  return (
    <>
      <SearchPage
        user={user}
        saved={saved}
        onSave={toggleSave}
        compareIds={compareIds}
        onCompare={handleAddToCompare}
        onSignInClick={() => setView('signin')}
        onSignOut={handleSignOut}
        onFavouritesClick={() => setView('favourites')}
      />
      {compareList.length > 0 && (
        <CompareBar
          selected={compareList}
          onRemove={handleRemoveFromCompare}
          onCompare={() => setView('compare')}
          onClear={handleClearCompare}
        />
      )}
      {toast && (
        <Toast message={toast.message} type={toast.type} onDismiss={() => setToast(null)} />
      )}
    </>
  )
}
