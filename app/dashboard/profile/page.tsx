'use client'

import { useState } from 'react'
import { useAuth } from '@/hooks/auth/useAuth'
import { useLinkedIn } from '@/hooks/linkedin/useLinkedIn'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Linkedin, Check, RefreshCw } from 'lucide-react'

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const { isConnected, isLoading: linkedInLoading, connectLinkedIn, disconnectLinkedIn, error: linkedInError } = useLinkedIn()
  const [isDark, setIsDark] = useState(false)

  const toggleDarkMode = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle('dark')
  }

  const handleLinkedInToggle = async () => {
    try {
      if (isConnected) {
        await disconnectLinkedIn()
      } else {
        await connectLinkedIn()
      }
    } catch (error) {
      // Error handled by reducer
    }
  }

  const fullName = user?.full_name || 'User'
  const nameParts = fullName.split(' ')
  const firstName = nameParts[0] || ''
  const lastName = nameParts.slice(1).join(' ') || ''

  return (
    <div className={`bg-gray-100 dark:bg-gray-900 font-sans min-h-screen text-gray-900 dark:text-gray-100 antialiased transition-colors duration-200 ${isDark ? 'dark' : ''}`}>
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        {/* Profile Header */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <CardTitle className="text-2xl">Welcome, {fullName}</CardTitle>
                <CardDescription className="mt-1">{user?.email}</CardDescription>
              </div>
              <Button
                onClick={handleLinkedInToggle}
                disabled={linkedInLoading}
                variant={isConnected ? "destructive" : "default"}
                className="mt-4 md:mt-0"
              >
                {linkedInLoading ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    {isConnected ? 'Disconnecting...' : 'Connecting...'}
                  </>
                ) : isConnected ? (
                  <>
                    <Linkedin className="mr-2 h-4 w-4" />
                    Disconnect LinkedIn
                  </>
                ) : (
                  <>
                    <Linkedin className="mr-2 h-4 w-4" />
                    Connect LinkedIn
                  </>
                )}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {linkedInError && (
              <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg text-sm">
                {linkedInError}
              </div>
            )}
            {isConnected && (
              <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                <Check className="h-5 w-5" />
                <span className="font-medium">LinkedIn Connected</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Profile Information */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>Your account details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Username
                </label>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border">
                  <span className="text-base font-medium text-gray-900 dark:text-gray-100">
                    {user?.username || 'N/A'}
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Full Name
                </label>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border">
                  <span className="text-base font-medium text-gray-900 dark:text-gray-100">
                    {fullName}
                  </span>
                </div>
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Email
                </label>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border">
                  <span className="text-base font-medium text-gray-900 dark:text-gray-100">
                    {user?.email || 'N/A'}
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Account Status
                </label>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border">
                  <span className={`text-base font-medium ${user?.is_active ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {user?.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">
                  Member Since
                </label>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border">
                  <span className="text-base font-medium text-gray-900 dark:text-gray-100">
                    {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Dark Mode Toggle */}
        <div className="fixed bottom-6 right-6">
          <Button
            onClick={toggleDarkMode}
            size="icon"
            className="rounded-full shadow-lg"
          >
            {isDark ? (
              <span className="text-lg">🌞</span>
            ) : (
              <span className="text-lg">🌙</span>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
