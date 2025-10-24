'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    setTimeout(() => {
      setLoading(false)
      console.log('Login attempt:', { email, password })
    }, 2000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-md animate-fade-in">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-12 h-12 flex items-center justify-center rounded-xl font-bold text-xl text-white"
               style={{
                 background: 'linear-gradient(135deg, #2563eb 0%, #8b5cf6 100%)',
                 boxShadow: 'var(--shadow-glow-blue)'
               }}>
            CF
          </div>
          <h1 className="text-3xl font-semibold">CoreFlow</h1>
        </div>

        <Card variant="elevated" padding="lg">
          <form onSubmit={handleLogin} className="stack stack-lg">
            <div className="stack stack-sm">
              <h2 className="text-2xl font-semibold">Welcome back</h2>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Sign in to your account to continue
              </p>
            </div>

            <div className="stack stack-md">
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                  </svg>
                }
              />

              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                icon={
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                }
              />

              <Link href="/forgot-password" className="text-sm font-medium self-end"
                    style={{ color: 'var(--accent-primary)' }}>
                Forgot password?
              </Link>
            </div>

            <Button type="submit" variant="primary" size="lg" loading={loading} fullWidth>
              Sign In
            </Button>

            <p className="text-sm text-center" style={{ color: 'var(--text-secondary)' }}>
              Don't have an account?{' '}
              <Link href="/register" className="font-medium"
                    style={{ color: 'var(--accent-primary)' }}>
                Sign up
              </Link>
            </p>
          </form>
        </Card>

        <p className="text-center text-xs mt-8" style={{ color: 'var(--text-tertiary)' }}>
          By signing in, you agree to our{' '}
          <Link href="/terms" style={{ color: 'var(--text-secondary)' }}>Terms of Service</Link>
          {' '}and{' '}
          <Link href="/privacy" style={{ color: 'var(--text-secondary)' }}>Privacy Policy</Link>
        </p>
      </div>
    </div>
  )
}