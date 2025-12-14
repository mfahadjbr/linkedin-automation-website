'use client'

import { useState } from 'react'

export default function StoragePage() {
  return (
    <div className="min-h-full">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-8 py-5 flex items-center justify-between flex-shrink-0 z-10">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Storage</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Showing 8 of 8 media items</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <span className="material-icons text-lg text-gray-500 dark:text-gray-400">filter_list</span>
              All Media
              <span className="material-icons text-lg text-gray-400">arrow_drop_down</span>
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-sky-600 hover:bg-blue-600 text-white rounded text-sm font-medium shadow-sm transition-colors">
            <span className="material-icons text-lg">upload</span>
            Upload
          </button>
        </div>
      </header>

      {/* Content Grid */}
      <div className="flex-1 overflow-y-auto p-8 bg-gray-100 dark:bg-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          
          {/* Media Item 1 - Image */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200 flex flex-col overflow-hidden group">
            <div className="relative aspect-video bg-gray-100 dark:bg-gray-700 group">
              <img alt="Laptop on desk" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMOEiTdoe_vF3kEvrHJnvc_haDsA8Y2ryfCKHf8foLTdy8_rNPWZ5dJJvNcIbe1sdzmxqwH3H4GuoogximhInEMbqmdqBiARVfdU0Vi4wOpYgzwfdfHibJGQPWLdNHK5NsXEclVXsLfWV92FE7fGGEC898MjHF8FKWqYQXim1U95DBF2O98980WKzuYVK4963P5j_GA1gKkxJGokJfauOnDvW7OmA8BnIAqnRy0C9MO53xdjx57GGmpeZruIPChcbxCM61TX3o5e4"/>
              <button className="absolute top-2 right-2 bg-sky-600 text-white text-[10px] px-2 py-1.5 rounded flex items-center gap-1 shadow-sm opacity-90 hover:opacity-100 transition-opacity">
                <span className="material-icons text-[12px]">send</span> Use in Post
              </button>
              <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1 backdrop-blur-sm">
                <span className="material-icons text-[12px]">image</span> Image
              </span>
            </div>
            <div className="p-4 flex flex-col gap-2">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate" title="693dd0f15901f_1765658865.jpg">693dd0f15901f_1765658865.jpg</h3>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>26.52 KB</span>
                <span>Dec 13, 2025</span>
              </div>
              <div className="flex gap-2 mt-1">
                <span className="px-2 py-0.5 rounded bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-[10px] font-medium border border-green-200 dark:border-green-800">uploaded</span>
                <span className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-[10px] font-medium border border-red-200 dark:border-red-800">Expired</span>
              </div>
            </div>
          </div>

          {/* Media Item 2 - Video */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200 flex flex-col overflow-hidden group">
            <div className="relative aspect-video bg-gray-900 group flex items-center justify-center">
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <h4 className="text-white font-bold text-lg leading-tight">Automate Your<br/>YouTube Success</h4>
                <p className="text-gray-300 text-[10px] mt-1">How It Works</p>
              </div>
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                <span className="material-icons text-white text-4xl opacity-80">play_circle_filled</span>
              </div>
              <button className="absolute top-2 right-2 bg-sky-600 text-white text-[10px] px-2 py-1.5 rounded flex items-center gap-1 shadow-sm opacity-90 hover:opacity-100 transition-opacity z-10">
                <span className="material-icons text-[12px]">send</span> Use in Post
              </button>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 flex items-center gap-2">
                <span className="material-icons text-white text-[12px]">play_arrow</span>
                <div className="flex-1 h-1 bg-gray-600 rounded-full overflow-hidden">
                  <div className="w-1/3 h-full bg-sky-600"></div>
                </div>
                <span className="text-[9px] text-white font-mono">0:00 / 1:00</span>
                <span className="material-icons text-white text-[12px]">volume_up</span>
              </div>
              <span className="absolute bottom-8 left-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1 backdrop-blur-sm z-10">
                <span className="material-icons text-[12px]">videocam</span> Video
              </span>
            </div>
            <div className="p-4 flex flex-col gap-2">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate" title="693dc7e245e89_1765656546.webm">693dc7e245e89_1765656546.webm</h3>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>4.88 MB</span>
                <span>Dec 13, 2025</span>
              </div>
              <div className="flex gap-2 mt-1">
                <span className="px-2 py-0.5 rounded bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 text-[10px] font-medium border border-green-200 dark:border-green-800">uploaded</span>
                <span className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-[10px] font-medium border border-red-200 dark:border-red-800">Expired</span>
              </div>
            </div>
          </div>

          {/* Media Item 3 - Image */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200 flex flex-col overflow-hidden group">
            <div className="relative aspect-video bg-gray-100 dark:bg-gray-700 group">
              <img alt="Butterfly on flower" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3wl2-2v-M-JU2En3u5wWZVGDZ1uDnn3ISZU_S8k2hxIaN6cFJtT-rkhQmCnnIz0PvvLwECdi1bSogRFNWNXfI88MkZcnSeHOvLsQrA04FzjQwQndMaZGj4ffIcF9nHxwbZVNDUYSqFvNHHTi1ToebfjJK6pRnO1m5CHmwc8KH7mogHXcZXfIpZv2oXK6pB773Adg4KOhZbePaHo0NHwMyJEaHYaylFPTuCoOA-v9s7BF-plE0SeaqlAd5GyQ3slHPxndeJm60JLA"/>
              <button className="absolute top-2 right-2 bg-sky-600 text-white text-[10px] px-2 py-1.5 rounded flex items-center gap-1 shadow-sm opacity-90 hover:opacity-100 transition-opacity">
                <span className="material-icons text-[12px]">send</span> Use in Post
              </button>
              <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1 backdrop-blur-sm">
                <span className="material-icons text-[12px]">image</span> Image
              </span>
            </div>
            <div className="p-4 flex flex-col gap-2">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate" title="593b23315a1fd_1765483313.jpg">593b23315a1fd_1765483313.jpg</h3>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>59.29 KB</span>
                <span>Dec 11, 2025</span>
              </div>
              <div className="flex gap-2 mt-1">
                <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-[10px] font-medium border border-indigo-200 dark:border-indigo-800">posted</span>
                <span className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-[10px] font-medium border border-red-200 dark:border-red-800">Expired</span>
              </div>
            </div>
          </div>

          {/* Media Item 4 - Image */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow duration-200 flex flex-col overflow-hidden group">
            <div className="relative aspect-video bg-gray-50 dark:bg-gray-700 group flex items-center justify-center p-4">
              <img alt="Cartoon character" className="h-full object-contain" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBivwwq_E3VUqGzxhbdVhAEEYnuMlkf_tN4gyWz6gvwVjqYR7vwJlkBB2hzDyeTzD6fmcyAkGdoo--jPIu01xqJK8oSIQu1l8P8pG9E8huQ3ocHpXIDxaQeowH2XvakAwUvHf8PvmLIndEq541NWdjJnAqtl6mfZn1WujF3_60jyZQ8XSBVQY664Ef0iaQoQNYRN_xbGdbrUqBDAag4fU5gysK9-6I8SAxaeXq5nQoRxXswFxjn_-R_F7UN0a8QDrmpegzN9tPFfo"/>
              <button className="absolute top-2 right-2 bg-sky-600 text-white text-[10px] px-2 py-1.5 rounded flex items-center gap-1 shadow-sm opacity-90 hover:opacity-100 transition-opacity">
                <span className="material-icons text-[12px]">send</span> Use in Post
              </button>
              <span className="absolute bottom-2 left-2 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded flex items-center gap-1 backdrop-blur-sm">
                <span className="material-icons text-[12px]">image</span> Image
              </span>
            </div>
            <div className="p-4 flex flex-col gap-2">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white truncate" title="693b231777e38_1765483287.jpg">693b231777e38_1765483287.jpg</h3>
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <span>19.64 KB</span>
                <span>Dec 11, 2025</span>
              </div>
              <div className="flex gap-2 mt-1">
                <span className="px-2 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-[10px] font-medium border border-indigo-200 dark:border-indigo-800">posted</span>
                <span className="px-2 py-0.5 rounded bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-[10px] font-medium border border-red-200 dark:border-red-800">Expired</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
