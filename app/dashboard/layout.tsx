'use client'

import { useState, useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/auth/useAuth'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const pathname = usePathname()
  const { isAuthenticated, isLoading: authLoading, user, logout } = useAuth()
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace("/login")
    }
  }, [isAuthenticated, authLoading, router])

  const toggleDarkMode = () => {
    setIsDark(!isDark)
    document.documentElement.classList.toggle('dark')
  }

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <div className={`bg-gray-100 dark:bg-gray-900 font-sans min-h-screen text-gray-900 dark:text-gray-100 antialiased transition-colors duration-200 ${isDark ? 'dark' : ''}`}>
      <div className="flex h-screen overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col justify-between hidden md:flex transition-colors duration-200">
          <div>
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <button className="flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 transition-colors">
                <span className="material-icons-outlined text-lg mr-2">arrow_back</span>
                Back to Connect
              </button>
            </div>
            <div className="px-6 py-5 flex items-center space-x-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md">
                in
              </div>
              <span className="font-semibold text-lg tracking-tight">LinkedIn</span>
            </div>
            <nav className="flex-1 px-4 space-y-1 mt-2">
              <a 
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  pathname === '/dashboard' 
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
                href="/dashboard"
              >
                <span className="material-icons-outlined mr-3 text-xl">dashboard</span>
                Dashboard
              </a>
              <a 
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  pathname === '/dashboard/profile' 
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
                href="/dashboard/profile"
              >
                <span className="material-icons-outlined mr-3 text-xl">person</span>
                My Profile
              </a>
              <a 
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  pathname.startsWith('/dashboard/posts') 
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
                href="/dashboard/posts"
              >
                <span className="material-icons-outlined mr-3 text-xl">post_add</span>
                Posts
              </a>
              <a 
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  pathname === '/dashboard/storage' 
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
                href="/dashboard/storage"
              >
                <span className="material-icons-outlined mr-3 text-xl">perm_media</span>
                Storage
              </a>
              <a 
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  pathname === '/dashboard/scheduled-posts' 
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
                href="/dashboard/scheduled-posts"
              >
                <span className="material-icons-outlined mr-3 text-xl">schedule</span>
                Scheduled Posts
              </a>
              <a 
                className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  pathname.startsWith('/dashboard/upload') 
                    ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
                href="/dashboard/upload"
              >
                <span className="material-icons-outlined mr-3 text-xl">upload</span>
                Upload
              </a>
            </nav>
          </div>
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <button 
              onClick={() => {
                logout()
                router.replace("/login")
              }}
              className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
            >
              <span className="material-icons-outlined mr-3 text-xl transform rotate-180">logout</span>
              Logout
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto relative">
          {/* Mobile Header */}
          <header className="md:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold text-xs">in</div>
              <span className="font-bold">LinkedIn</span>
            </div>
            <button className="text-gray-500 dark:text-gray-400">
              <span className="material-icons-outlined">menu</span>
            </button>
          </header>

          {/* Content */}
          <div className="min-h-full">
            {children}
          </div>

          {/* Dark Mode Toggle */}
          <button 
            className="fixed bottom-6 right-6 p-3 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 z-50 transition-transform hover:scale-105"
            onClick={toggleDarkMode}
          >
            <span className={`material-icons-outlined ${isDark ? 'hidden' : 'block'}`}>dark_mode</span>
            <span className={`material-icons-outlined ${isDark ? 'block' : 'hidden'}`}>light_mode</span>
          </button>
        </main>
      </div>
    </div>
  )
}


