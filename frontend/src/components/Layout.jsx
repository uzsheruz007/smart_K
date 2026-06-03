import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useAuth } from '../context/AuthContext'

const PAGE_TITLES_BY_ROLE = {
  admin: {
    '/': 'Bosh sahifa', '/children': 'Bolalar & Guruhlar', '/teachers': 'Tarbiyachilar',
    '/documents': 'Hujjatlar', '/menu': 'Taomnoma', '/courses': 'Pulli Kurslar',
    '/media': 'Ertaklar Olami', '/finance': "To'lovlar", '/chat': 'Online Chat',
  },
  teacher: {
    '/': 'Bosh sahifa', '/children': 'Mening Guruhim', '/documents': 'Hujjatlar',
    '/menu': 'Taomnoma', '/media': "O'quv Materiallar", '/chat': 'Ota-onalar Chat',
  },
  parent: {
    '/': 'Bosh sahifa', '/children': 'Farzandim', '/courses': 'Kurslar',
    '/media': "Ta'lim Olami", '/finance': "To'lovlarim", '/chat': 'Chat',
  },
}

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()
  const { user } = useAuth()
  const role = user?.role || 'parent'
  const titles = PAGE_TITLES_BY_ROLE[role] || PAGE_TITLES_BY_ROLE.parent
  const title = titles[location.pathname] || 'Smart Kids'

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top navbar */}
        <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between shadow-sm z-10">
          <div className="flex items-center gap-4">
            <button
              className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
              onClick={() => setSidebarOpen(true)}
            >
              <div className="w-5 h-0.5 bg-gray-600 mb-1 rounded"></div>
              <div className="w-5 h-0.5 bg-gray-600 mb-1 rounded"></div>
              <div className="w-5 h-0.5 bg-gray-600 rounded"></div>
            </button>
            <h2 className="font-fredoka text-xl text-gray-700">{title}</h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 bg-yellow-50 border border-yellow-200 rounded-full px-3 py-1.5">
              <span className="text-sm">🌞</span>
              <span className="text-xs font-medium text-yellow-700">
                {new Date().toLocaleDateString('uz-UZ', { weekday: 'long', day: 'numeric', month: 'long' })}
              </span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
