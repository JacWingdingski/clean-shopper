import { useEffect, useRef, useState } from 'react'
import { supabase } from './lib/supabase'
import type { User } from '@supabase/supabase-js'
import SignInPage from './features/auth/SignInPage'
import SignUpPage from './features/auth/SignUpPage'
import SearchPage from './features/search/SearchPage'
import FavouritesPage from './features/favourites/FavouritesPage'

type View = 'app' | 'signin' | 'signup' | 'favourites'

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
  const activityListenersAdded = useRef(false)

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
      <FavouritesPage
        user={user}
        saved={saved}
        onSave={toggleSave}
        onBack={() => setView('app')}
        onSignOut={handleSignOut}
        onFavouritesClick={() => setView('favourites')}
      />
    )
  }

  return (
    <SearchPage
      user={user}
      saved={saved}
      onSave={toggleSave}
      onSignInClick={() => setView('signin')}
      onSignOut={handleSignOut}
      onFavouritesClick={() => setView('favourites')}
    />
  )
}
