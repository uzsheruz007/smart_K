import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const NAV_BY_ROLE = {
  admin: [
    { path: '/',          label: 'Bosh sahifa',       icon: '🏠', exact: true },
    { path: '/children',  label: 'Bolalar & Guruhlar', icon: '🧒' },
    { path: '/teachers',  label: 'Tarbiyachilar',      icon: '👩‍🏫' },
    { path: '/documents', label: 'Hujjatlar',          icon: '📂' },
    { path: '/menu',      label: 'Taomnoma',           icon: '🍱' },
    { path: '/courses',   label: 'Pulli Kurslar',      icon: '🚀' },
    { path: '/media',     label: 'Ertaklar Olami',     icon: '🎬' },
    { path: '/finance',   label: "To'lovlar",          icon: '💰' },
    { path: '/chat',      label: 'Online Chat',        icon: '💬' },
  ],
  teacher: [
    { path: '/',          label: 'Bosh sahifa',    icon: '🏠', exact: true },
    { path: '/children',  label: 'Mening Guruhim', icon: '🧒' },
    { path: '/documents', label: 'Hujjatlar',      icon: '📂' },
    { path: '/menu',      label: 'Taomnoma',       icon: '🍱' },
    { path: '/media',     label: 'O\'quv Materiallar', icon: '🎬' },
    { path: '/chat',      label: 'Ota-onalar Chat', icon: '💬' },
  ],
  parent: [
    { path: '/',         label: 'Bosh sahifa',  icon: '🏠', exact: true },
    { path: '/children', label: 'Farzandim',    icon: '🧒' },
    { path: '/courses',  label: 'Kurslar',      icon: '🚀' },
    { path: '/media',    label: 'Ta\'lim Olami', icon: '🎬' },
    { path: '/finance',  label: "To'lovlarim",  icon: '💰' },
    { path: '/chat',     label: 'Chat',         icon: '💬' },
  ],
}

const ROLE_LABELS = { admin: 'Administrator', teacher: 'Tarbiyachi', parent: 'Ota-ona' }
const ROLE_ICONS  = { admin: '👑', teacher: '👩‍🏫', parent: '👨‍👩‍👧' }

const GRAD_BY_ROLE = {
  admin:   'from-[#1F497D] to-[#4BACC6]',
  teacher: 'from-[#9BBB59] to-[#4BACC6]',
  parent:  'from-[#F79646] to-[#C0504D]',
}

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const role = user?.role || 'parent'
  const navItems = NAV_BY_ROLE[role] || NAV_BY_ROLE.parent

  const handleLogout = () => {
    if (confirm('Tizimdan chiqmoqchimisiz?')) {
      logout()
      navigate('/login')
    }
  }

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-20 lg:hidden" onClick={onClose} />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-72 bg-white shadow-2xl flex flex-col
        transform transition-transform duration-300
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo */}
        <div className={`p-6 bg-gradient-to-br ${GRAD_BY_ROLE[role]}`}>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">
              🌟
            </div>
            <div>
              <h1 className="font-fredoka text-2xl text-white font-bold">Smart Kids</h1>
              <p className="text-white/70 text-xs">Maktabgacha ta'lim</p>
            </div>
          </div>
        </div>

        {/* User info */}
        <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${GRAD_BY_ROLE[role]} flex items-center justify-center text-lg`}>
              {ROLE_ICONS[role]}
            </div>
            <div className="overflow-hidden">
              <p className="font-semibold text-sm text-gray-800 truncate">
                {user?.first_name} {user?.last_name}
              </p>
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                role === 'admin'   ? 'bg-blue-100 text-blue-600' :
                role === 'teacher' ? 'bg-green-100 text-green-600' :
                                     'bg-orange-100 text-orange-600'
              }`}>
                {ROLE_LABELS[role]}
              </span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 overflow-y-auto space-y-1">
          {navItems.map(({ path, label, icon, exact }) => (
            <NavLink
              key={path}
              to={path}
              end={exact}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-2xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-primary text-white shadow-md shadow-primary/30 translate-x-1'
                    : 'text-gray-600 hover:bg-primary/10 hover:text-primary hover:translate-x-1'
                }`
              }
            >
              <span className="text-xl">{icon}</span>
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-red-500 hover:bg-red-50 transition-all duration-200 font-medium text-sm"
          >
            <span className="text-xl">🚪</span>
            <span>Tizimdan chiqish</span>
          </button>
        </div>
      </aside>
    </>
  )
}
