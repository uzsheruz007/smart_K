import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Children from './pages/Children'
import Teachers from './pages/Teachers'
import Documents from './pages/Documents'
import MenuPage from './pages/MenuPage'
import Courses from './pages/Courses'
import Media from './pages/Media'
import Chat from './pages/Chat'
import Finance from './pages/Finance'

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
      <div className="text-center">
        <div className="text-6xl mb-4 animate-bounce">🎈</div>
        <p className="font-fredoka text-2xl text-primary">Yuklanmoqda...</p>
      </div>
    </div>
  )
  return user ? children : <Navigate to="/login" replace />
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Dashboard />} />
            <Route path="children" element={<Children />} />
            <Route path="teachers" element={<Teachers />} />
            <Route path="documents" element={<Documents />} />
            <Route path="menu" element={<MenuPage />} />
            <Route path="courses" element={<Courses />} />
            <Route path="media" element={<Media />} />
            <Route path="chat" element={<Chat />} />
            <Route path="finance" element={<Finance />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
