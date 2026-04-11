import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import Button from '../../components/Button'

interface SignInPageProps {
  onNavigateToSignUp: () => void
  onSignIn?: () => void
  onBack?: () => void
}

export default function SignInPage({ onNavigateToSignUp, onSignIn, onBack }: SignInPageProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setIsLoading(true)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
    } else {
      onSignIn?.()
    }

    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-surface-page flex items-center justify-center px-4">
      <div className="w-full max-w-md">

        {/* Back link */}
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-small text-neutral-500 hover:text-neutral-800 transition-colors duration-fast mb-6"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to products
          </button>
        )}

        {/* Card */}
        <div className="bg-surface-card rounded-lg shadow-sm border border-neutral-200 p-8 flex flex-col gap-6">

          {/* Header */}
          <div className="flex flex-col gap-1">
            <h1 className="text-h3 font-medium text-neutral-800">Welcome back</h1>
            <p className="text-small text-neutral-500">Sign in to your Clean Shopper account.</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label className="text-small font-medium text-neutral-700" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 text-body text-neutral-700 placeholder:text-neutral-400 bg-surface-card border border-neutral-200 rounded-md outline-none transition-all duration-fast focus:border-transparent focus:ring-2 focus:ring-primary focus:ring-offset-2"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label className="text-small font-medium text-neutral-700" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                required
                className="w-full px-4 py-3 text-body text-neutral-700 placeholder:text-neutral-400 bg-surface-card border border-neutral-200 rounded-md outline-none transition-all duration-fast focus:border-transparent focus:ring-2 focus:ring-primary focus:ring-offset-2"
              />
            </div>

            {/* Error */}
            {error && (
              <p className="text-small text-error">{error}</p>
            )}

            {/* Submit */}
            <Button type="submit" size="lg" isLoading={isLoading} disabled={!email || !password}>
              Sign in
            </Button>

          </form>

          {/* Sign up link */}
          <p className="text-small text-neutral-500 text-center">
            Don't have an account?{' '}
            <button
              onClick={onNavigateToSignUp}
              className="text-primary hover:text-primary-dark font-medium transition-colors duration-fast"
            >
              Sign up
            </button>
          </p>

        </div>
      </div>
    </div>
  )
}
