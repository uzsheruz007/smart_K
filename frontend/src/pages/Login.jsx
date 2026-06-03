import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const decorItems = ['⭐', '🌙', '🎈', '🌟', '🎀', '🎠', '🌈', '✨']

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [isRegister, setIsRegister] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login(username, password)
      navigate('/')
    } catch {
      setError("Login yoki parol xato!")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center"
      style={{ background: 'linear-gradient(135deg, #4BACC6 0%, #1F497D 50%, #8064A2 100%)' }}>

      {/* Floating decorations */}
      {decorItems.map((item, i) => (
        <div key={i} className="absolute text-3xl opacity-20 animate-float pointer-events-none select-none"
          style={{
            left: `${10 + (i * 12)}%`,
            top: `${10 + (i % 3) * 30}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${3 + (i % 3)}s`,
          }}>
          {item}
        </div>
      ))}

      {/* Circles */}
      <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-white/10 animate-float" style={{ animationDelay: '0s' }} />
      <div className="absolute bottom-20 right-10 w-60 h-60 rounded-full bg-white/5 animate-float" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/3 right-1/4 w-20 h-20 rounded-full bg-secondary/20 animate-float" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 w-full max-w-md px-4">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-white shadow-2xl mb-4 animate-bounce-slow">
            <span className="text-4xl">🌟</span>
          </div>
          <h1 className="font-fredoka text-5xl text-white font-bold drop-shadow-lg">Smart Kids</h1>
          <p className="text-white/80 mt-2 font-medium">Maktabgacha ta'lim platformasi</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="font-fredoka text-2xl text-center text-gray-700 mb-6">
            {isRegister ? "Ro'yxatdan o'tish" : "Tizimga kirish"}
          </h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-2xl px-4 py-3 mb-5 text-sm flex items-center gap-2">
              <span>❌</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <input
                className="input-field"
                type="text"
                placeholder="To'liq ismingiz"
              />
            )}
            <input
              className="input-field"
              type="text"
              placeholder="Login"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />
            <input
              className="input-field"
              type="password"
              placeholder="Parol"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 text-base disabled:opacity-60 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg, #4BACC6, #1F497D)' }}
            >
              {loading ? '⏳ Yuklanmoqda...' : isRegister ? "RO'YXATDAN O'TISH" : 'KIRISH'}
            </button>
          </form>

          <p className="text-center mt-5 text-sm text-gray-500">
            {isRegister ? 'Allaqachon akkaunt bormi? ' : "Akkauntingiz yo'qmi? "}
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-primary font-semibold hover:underline"
            >
              {isRegister ? 'Kirish' : "Ro'yxatdan o'tish"}
            </button>
          </p>

          {/* Demo credentials */}
          {!isRegister && (
            <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <p className="text-xs font-semibold text-blue-600 mb-2">🔑 Demo kirish ma'lumotlari:</p>
              <div className="space-y-1 text-xs text-gray-600">
                <p>👑 Admin: <code className="bg-white px-2 py-0.5 rounded font-mono">admin / admin123</code></p>
                <p>👩‍🏫 Tarbiyachi: <code className="bg-white px-2 py-0.5 rounded font-mono">dilnoza / teacher123</code></p>
                <p>👨 Ota-ona: <code className="bg-white px-2 py-0.5 rounded font-mono">aziz_aliyev / parent123</code></p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
