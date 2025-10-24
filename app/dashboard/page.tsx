'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (!token || !userData) {
      router.push('/login')
      return
    }
    
    setUser(JSON.parse(userData))
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/login')
  }

  if (!user) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="min-h-screen p-8 bg-[#0a0a0b]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {user.firstName}! 👋</h1>
            <p className="text-gray-400">{user.email}</p>
          </div>
          <Button variant="secondary" onClick={handleLogout}>
            Logout
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="elevated" padding="lg">
            <h3 className="text-xl font-semibold mb-2">Projects</h3>
            <p className="text-4xl font-bold text-blue-500">0</p>
            <p className="text-gray-400 text-sm mt-2">Active projects</p>
          </Card>

          <Card variant="elevated" padding="lg">
            <h3 className="text-xl font-semibold mb-2">Tasks</h3>
            <p className="text-4xl font-bold text-green-500">0</p>
            <p className="text-gray-400 text-sm mt-2">Pending tasks</p>
          </Card>

          <Card variant="elevated" padding="lg">
            <h3 className="text-xl font-semibold mb-2">Team</h3>
            <p className="text-4xl font-bold text-purple-500">1</p>
            <p className="text-gray-400 text-sm mt-2">Team members</p>
          </Card>
        </div>

        <Card variant="elevated" padding="lg" className="mt-6">
          <h3 className="text-xl font-semibold mb-4">🎉 Success!</h3>
          <p className="text-gray-300 mb-4">
            Your full-stack authentication is working! You successfully:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-400">
            <li>Created an account via the backend API</li>
            <li>Received a JWT token</li>
            <li>Logged in successfully</li>
            <li>Protected this dashboard route</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}