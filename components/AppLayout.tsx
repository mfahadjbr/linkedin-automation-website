'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  const [isDark, setIsDark] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const saved = localStorage.getItem('darkMode')
    if (saved) {
      setIsDark(JSON.parse(saved))
      document.documentElement.classList.toggle('dark', JSON.parse(saved))
    }
  }, [])

  const toggleDarkMode = () => {
    const newMode = !isDark
    setIsDark(newMode)
    localStorage.setItem('darkMode', JSON.stringify(newMode))
    document.documentElement.classList.toggle('dark', newMode)
  }

  const isAuthPage = pathname === '/login' || pathname === '/signup'
  const isLandingPage = pathname === '/' || pathname === '/about' || pathname === '/features' || pathname === '/how-it-works'
  
  if (isAuthPage || isLandingPage) {
    return <>{children}</>
  }

  return (
    <div className={`font-sans bg-gray-100 dark:bg-slate-900 text-gray-800 dark:text-gray-200 h-screen overflow-hidden flex transition-colors duration-200 ${isDark ? 'dark' : ''}`}>
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col justify-between flex-shrink-0 z-20 transition-colors duration-200">
        <div>
          <div className="h-14 flex items-center px-6 border-b border-gray-100 dark:border-gray-800">
            <a className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-sky-600 transition-colors" href="/dashboard">
              <span className="material-icons text-lg">arrow_back</span>
              Back to Dashboard
            </a>
          </div>
          <div className="px-6 py-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 bg-sky-600 rounded flex items-center justify-center text-white flex-shrink-0">
                <span className="font-bold text-sm">in</span>
              </div>
              <span className="font-semibold text-gray-900 dark:text-white">LinkedIn</span>
            </div>
            <nav className="space-y-1">
              <a className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                pathname === '/profile' 
                  ? 'text-sky-600 bg-blue-50 dark:bg-sky-600/10' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
              }`} href="/profile">
                <span className="material-icons text-[20px]">person_outline</span>
                My Profile
              </a>
              <a className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                pathname === '/dashboard/posts' 
                  ? 'text-sky-600 bg-blue-50 dark:bg-sky-600/10' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
              }`} href="/dashboard/posts">
                <span className="material-icons text-[20px] transform rotate-90">article</span>
                Post
              </a>
              <a className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                pathname === '/storage' 
                  ? 'text-sky-600 bg-blue-50 dark:bg-sky-600/10' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
              }`} href="/storage">
                <span className="material-icons text-[20px]">folder_open</span>
                Storage
              </a>
              <a className={`flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                pathname === '/scheduled-posts' 
                  ? 'text-sky-600 bg-blue-50 dark:bg-sky-600/10' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
              }`} href="/scheduled-posts">
                <span className="material-icons text-[20px]">schedule</span>
                Scheduled Posts
              </a>
            </nav>
          </div>
        </div>
        <div className="p-4 border-t border-gray-100 dark:border-gray-800">
          <a href="/login" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-red-500 hover:text-red-600 dark:hover:text-red-400 transition-colors w-full text-left">
            <span className="material-icons text-[20px] transform rotate-180">logout</span>
            Logout
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {children}
      </main>

      {/* Dark Mode Toggle */}
      <button 
        className="fixed bottom-6 right-6 p-3 bg-sky-600 text-white rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 z-50 transition-transform hover:scale-105"
        onClick={toggleDarkMode}
      >
        <span className={`material-icons ${isDark ? 'hidden' : 'block'}`}>dark_mode</span>
        <span className={`material-icons ${isDark ? 'block' : 'hidden'}`}>light_mode</span>
      </button>
    </div>
  )
}
