'use client'

export default function ProfilePage() {
  return (
    <>
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-8 py-5 flex items-center justify-between flex-shrink-0 z-10">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Profile</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Basic details fetched from your LinkedIn account</p>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8 bg-gray-100 dark:bg-slate-900">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Profile Header */}
          <div className="bg-blue-600 rounded-xl shadow-lg overflow-hidden relative">
            <div className="absolute inset-0 opacity-10">
              <svg height="100%" width="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern height="20" id="dots" patternUnits="userSpaceOnUse" width="20">
                    <circle cx="2" cy="2" fill="white" r="1"></circle>
                  </pattern>
                </defs>
                <rect fill="url(#dots)" height="100%" width="100%"></rect>
              </svg>
            </div>
            <div className="relative p-8 flex flex-col md:flex-row md:items-center justify-between z-10">
              <div className="flex flex-col md:flex-row items-center md:space-x-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full border-4 border-white/30 p-1">
                    <img 
                      alt="Profile Picture of Muhammad Uzair Yasin" 
                      className="w-full h-full rounded-full object-cover shadow-sm bg-white" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDm3c7PO-CCp9rNxAkGSk7Q_ZgL-BSZKV3e5119a9xwQw2t-6AQQGSYZJmTa5peSuDz8w7c4wBLXO1sIpbdoZNg8V8Vdndc-jlqOj_K6iyWQP8ACV3pngnrsHpNWyFGAmEeP81BnvNTq_jvpaTeOiN2p_2eD8jQ-L2OEejn4YB0zSwJ_8_lKdx24RoXJi05N4Ka99OMWnkOgoZOBgsWNs_IXz1F_xb1D5gHI0IVjONZXSTNnCF87T9nKgx52ayVmgN0dqLI8VXyJGo"
                    />
                  </div>
                  <div className="absolute bottom-1 right-1 bg-green-500 text-white rounded-full p-1 border-2 border-blue-600 shadow-sm flex items-center justify-center">
                    <span className="material-icons-outlined text-sm" style={{fontSize: '14px'}}>check</span>
                  </div>
                </div>
                <div className="text-center md:text-left mt-4 md:mt-0 text-white">
                  <h1 className="text-2xl font-bold tracking-tight">Muhammad Uzair Yasin</h1>
                  <div className="flex flex-col md:flex-row md:items-center mt-1 space-y-1 md:space-y-0 md:space-x-3 text-blue-100 text-sm">
                    <span className="flex items-center justify-center md:justify-start">
                      <span className="material-icons-outlined text-sm mr-1.5">email</span>
                      uzairyasin83@gmail.com
                    </span>
                    <span className="hidden md:inline">•</span>
                    <span className="bg-white/20 px-2 py-0.5 rounded text-xs font-medium flex items-center self-center">
                      <span className="material-icons-outlined text-xs mr-1">verified</span> Verified
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-6 md:mt-0">
                <button className="bg-white/10 hover:bg-white/20 text-white border border-white/40 px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center">
                  <span className="material-icons-outlined text-sm mr-2 animate-spin-slow">refresh</span>
                  Refresh
                </button>
              </div>
            </div>
          </div>

          {/* Profile Information */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 transition-colors duration-200">
            <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Profile Information</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Basic details fetched from your LinkedIn account.</p>
            </div>
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8">
                <div className="group">
                  <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">First Name</label>
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-transparent group-hover:border-gray-200 dark:group-hover:border-gray-600 transition-all">
                    <span className="text-base font-medium text-gray-900 dark:text-gray-100">Muhammad Uzair</span>
                    <span className="material-icons-outlined text-gray-400 opacity-0 group-hover:opacity-100 text-sm cursor-pointer">content_copy</span>
                  </div>
                </div>
                <div className="group">
                  <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Last Name</label>
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-transparent group-hover:border-gray-200 dark:group-hover:border-gray-600 transition-all">
                    <span className="text-base font-medium text-gray-900 dark:text-gray-100">Yasin</span>
                    <span className="material-icons-outlined text-gray-400 opacity-0 group-hover:opacity-100 text-sm cursor-pointer">content_copy</span>
                  </div>
                </div>
                <div className="group md:col-span-2">
                  <label className="block text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wider mb-2">Primary Email</label>
                  <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-transparent group-hover:border-gray-200 dark:group-hover:border-gray-600 transition-all">
                    <span className="text-base font-medium text-gray-900 dark:text-gray-100">uzairyasin83@gmail.com</span>
                    <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs px-2 py-1 rounded font-medium">Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-spin-slow:hover {
          animation: spin-slow 2s linear infinite;
        }
      `}</style>
    </>
  )
}
