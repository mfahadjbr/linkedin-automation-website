'use client'

import { useState } from 'react'

export default function ScheduledPostsPage() {
  return (
    <div className="min-h-full">
      {/* Header */}
      <div className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6 md:px-8">
        <h1 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Scheduled Posts</h1>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <img alt="User Avatar" className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-600" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr-zVBCyldGTr-N0P4UDy1cNQ2gl5gRvJlw-m7MTkdd1j7ZTkwOnlaRUijaCsUQ5vOseZ-7g8Un7b7MTac0uSBzdYg9Wb62r630DsexobHdF3n3saEhgZGIhkLcSyC7s7Y65kOXw_c1eKJLV3ZA2Tdoko0wZtWmpn-SP9vcTsWLwe-mfyoqTu-wU1qENcQIAL-4YVhnYzwF097fD8Q8tOTitCysiM05x4GR30EgWcbOF8TqCjStUMS11bQlJQTrnqPWkiB35we-jI"/>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
          <div>
            <h2 className="text-lg font-medium text-gray-800 dark:text-gray-100">Manage your scheduled LinkedIn posts</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">View, edit, or delete upcoming content.</p>
          </div>
          <button className="mt-4 sm:mt-0 flex items-center justify-center bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-md text-sm font-medium shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-700">
            <span className="material-icons text-base mr-2">add</span>
            New Post
          </button>
        </div>

        {/* Upcoming Queue */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg border border-gray-200 dark:border-gray-700 mb-10">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100">Upcoming Queue</h3>
          </div>
          <div className="p-12 flex flex-col items-center justify-center text-center">
            <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-full mb-4">
              <span className="material-icons text-4xl text-gray-400 dark:text-gray-500">schedule</span>
            </div>
            <h3 className="text-lg font-medium text-gray-800 dark:text-gray-100 mb-1">No scheduled or failed posts found</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm max-w-sm mx-auto mb-6">You're all caught up! Schedule a new post to see it appear here in your timeline.</p>
            <button className="text-blue-700 hover:text-blue-800 font-medium text-sm">Schedule a post to see it here</button>
          </div>
        </div>

        {/* Schedule New Post */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Schedule New Post</h3>
            <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-md p-1">
              <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors text-gray-600 dark:text-gray-400">
                <span className="material-icons text-sm">chevron_left</span>
              </button>
              <span className="text-sm font-medium px-2 text-gray-800 dark:text-gray-100">Tuesday, November 4</span>
              <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors text-gray-600 dark:text-gray-400">
                <span className="material-icons text-sm">chevron_right</span>
              </button>
            </div>
          </div>

          {/* Time Slots */}
          <div className="bg-white dark:bg-gray-800 shadow rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            {/* 9:00 AM */}
            <div className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
              <div className="w-24 flex-shrink-0 text-sm font-medium text-gray-600 dark:text-gray-400">
                9:00 AM
              </div>
              <div className="flex-1 border-l border-dashed border-gray-300 dark:border-gray-700 h-8 mx-4 group-hover:border-blue-700 group-hover:border-solid transition-colors"></div>
              <button className="opacity-0 group-hover:opacity-100 flex items-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:border-blue-700 text-gray-600 dark:text-gray-400 hover:text-blue-700 px-3 py-1.5 rounded text-xs font-medium transition-all shadow-sm">
                <span className="material-icons text-xs mr-1">add</span> New
              </button>
            </div>

            {/* 12:00 PM */}
            <div className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
              <div className="w-24 flex-shrink-0 text-sm font-medium text-gray-600 dark:text-gray-400">
                12:00 PM
              </div>
              <div className="flex-1 border-l border-dashed border-gray-300 dark:border-gray-700 h-8 mx-4 group-hover:border-blue-700 group-hover:border-solid transition-colors"></div>
              <button className="opacity-0 group-hover:opacity-100 flex items-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:border-blue-700 text-gray-600 dark:text-gray-400 hover:text-blue-700 px-3 py-1.5 rounded text-xs font-medium transition-all shadow-sm">
                <span className="material-icons text-xs mr-1">add</span> New
              </button>
            </div>

            {/* 3:00 PM */}
            <div className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
              <div className="w-24 flex-shrink-0 text-sm font-medium text-gray-600 dark:text-gray-400">
                3:00 PM
              </div>
              <div className="flex-1 border-l border-dashed border-gray-300 dark:border-gray-700 h-8 mx-4 group-hover:border-blue-700 group-hover:border-solid transition-colors"></div>
              <button className="opacity-0 group-hover:opacity-100 flex items-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:border-blue-700 text-gray-600 dark:text-gray-400 hover:text-blue-700 px-3 py-1.5 rounded text-xs font-medium transition-all shadow-sm">
                <span className="material-icons text-xs mr-1">add</span> New
              </button>
            </div>

            {/* 6:00 PM */}
            <div className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
              <div className="w-24 flex-shrink-0 text-sm font-medium text-gray-600 dark:text-gray-400">
                6:00 PM
              </div>
              <div className="flex-1 border-l border-dashed border-gray-300 dark:border-gray-700 h-8 mx-4 group-hover:border-blue-700 group-hover:border-solid transition-colors"></div>
              <button className="opacity-0 group-hover:opacity-100 flex items-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:border-blue-700 text-gray-600 dark:text-gray-400 hover:text-blue-700 px-3 py-1.5 rounded text-xs font-medium transition-all shadow-sm">
                <span className="material-icons text-xs mr-1">add</span> New
              </button>
            </div>

            {/* 9:00 PM */}
            <div className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
              <div className="w-24 flex-shrink-0 text-sm font-medium text-gray-600 dark:text-gray-400">
                9:00 PM
              </div>
              <div className="flex-1 border-l border-dashed border-gray-300 dark:border-gray-700 h-8 mx-4 group-hover:border-blue-700 group-hover:border-solid transition-colors relative">
              </div>
              <button className="opacity-0 group-hover:opacity-100 flex items-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:border-blue-700 text-gray-600 dark:text-gray-400 hover:text-blue-700 px-3 py-1.5 rounded text-xs font-medium transition-all shadow-sm">
                Custom String
              </button>
            </div>

            {/* Custom Time */}
            <div className="flex items-center p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group bg-gray-50 dark:bg-gray-800/20">
              <div className="w-24 flex-shrink-0 text-sm font-medium text-blue-700">
                Custom Time
              </div>
              <div className="flex-1 mx-4"></div>
              <button className="flex items-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 hover:border-blue-700 text-gray-600 dark:text-gray-400 hover:text-blue-700 px-3 py-1.5 rounded text-xs font-medium transition-all shadow-sm">
                <span className="material-icons text-xs mr-1">add</span> New
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
