import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { useApi, useAction } from '../hooks/useApi'
import api from '../api/axios'
import { SkeletonGrid, SkeletonTable } from '../components/Skeleton'

const GRADS = [
  'linear-gradient(135deg,#4BACC6,#38bdf8)',
  'linear-gradient(135deg,#F79646,#fbbf24)',
  'linear-gradient(135deg,#9BBB59,#4ade80)',
  'linear-gradient(135deg,#8064A2,#a78bfa)',
]

export default function Teachers() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { data: teachers, loading, refetch } = useApi('/auth/users/?role=teacher')
  const { run, loading: saving } = useAction()

  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ first_name:'', last_name:'', username:'', password:'', phone:'', email:'' })

  if (user?.role !== 'admin') return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center animate-fade-in">
      <div className="text-6xl mb-4">🚫</div>
      <h2 className="font-fredoka text-2xl text-gray-600 mb-2">Ruxsat yo'q</h2>
      <p className="text-gray-400 mb-6">Bu sahifaga faqat administrator kirishi mumkin</p>
      <button onClick={() => navigate('/')} className="btn-primary">Bosh sahifaga qaytish</button>
    </div>
  )

  const handleAdd = async (e) => {
    e.preventDefault()
    await run(
      () => api.post('/auth/register/', { ...form, role: 'teacher' }),
      { success: `${form.first_name} ${form.last_name} tizimga qo'shildi!` }
    )
    refetch()
    setShowModal(false)
    setForm({ first_name:'', last_name:'', username:'', password:'', phone:'', email:'' })
  }

  const list = teachers || []

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="rounded-3xl p-6 text-white shadow-xl relative overflow-hidden"
        style={{ background:'linear-gradient(135deg,#1F497D,#4BACC6)' }}>
        <div className="absolute right-4 top-4 opacity-15 text-[100px] select-none">👩‍🏫</div>
        <h2 className="font-fredoka text-2xl font-bold mb-1">Tarbiyachilar Boshqaruvi</h2>
        <p className="text-white/80">Xodimlar va guruh tarbiyachilarini boshqaring</p>
        <div className="flex gap-3 mt-4">
          <span className="bg-white/20 text-sm px-3 py-1 rounded-full">👩‍🏫 {list.length} ta xodim</span>
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={() => setShowModal(true)} className="btn-primary flex items-center gap-2">
          + Yangi Tarbiyachi
        </button>
      </div>

      {loading ? <SkeletonGrid count={4} /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {list.map((t, i) => (
            <div key={t.id} className="card hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-lg"
                style={{ background: GRADS[i % 4] }}>👩‍🏫</div>
              <h3 className="font-fredoka text-lg text-gray-800 mb-1">{t.first_name} {t.last_name}</h3>
              <p className="text-xs text-gray-400 mb-3">Tarbiyachi</p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <span>👤</span>
                  <code className="bg-gray-100 px-2 py-0.5 rounded-lg text-xs font-mono">{t.username}</code>
                </div>
                {t.phone && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <span>📱</span><span className="text-xs">{t.phone}</span>
                  </div>
                )}
                {t.email && (
                  <div className="flex items-center gap-2 text-gray-600">
                    <span>📧</span><span className="text-xs truncate">{t.email}</span>
                  </div>
                )}
              </div>
              <div className="flex gap-2 mt-4">
                <button className="flex-1 btn-outline text-xs py-2">Tahrirlash</button>
                <button className="flex-1 btn-primary text-xs py-2">Profil</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && (
        <div className="card overflow-hidden p-0">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-fredoka text-xl text-gray-700">📋 Barcha Xodimlar</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>{['Xodim','Username','Telefon','Email','Holat'].map(h => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {list.map((t, i) => (
                  <tr key={t.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
                          style={{ background: GRADS[i % 4] }}>
                          {(t.first_name || 'T')[0]}
                        </div>
                        <span className="font-semibold text-gray-800">{t.first_name} {t.last_name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <code className="bg-gray-100 px-2 py-1 rounded-lg text-xs font-mono">{t.username}</code>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">{t.phone || '—'}</td>
                    <td className="px-5 py-4 text-sm text-gray-500">{t.email || '—'}</td>
                    <td className="px-5 py-4"><span className="badge-green">Faol</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <h3 className="font-fredoka text-2xl text-gray-700 mb-5">👩‍🏫 Yangi Tarbiyachi</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500 mb-1 block">Ismi</label>
                  <input className="input-field" placeholder="Ism" value={form.first_name}
                    onChange={e => setForm({...form, first_name: e.target.value})} required />
                </div>
                <div>
                  <label className="text-sm text-gray-500 mb-1 block">Familiyasi</label>
                  <input className="input-field" placeholder="Familiya" value={form.last_name}
                    onChange={e => setForm({...form, last_name: e.target.value})} required />
                </div>
                <div>
                  <label className="text-sm text-gray-500 mb-1 block">Username</label>
                  <input className="input-field" placeholder="login_nomi" value={form.username}
                    onChange={e => setForm({...form, username: e.target.value})} required />
                </div>
                <div>
                  <label className="text-sm text-gray-500 mb-1 block">Parol</label>
                  <input className="input-field" type="password" placeholder="Parol" value={form.password}
                    onChange={e => setForm({...form, password: e.target.value})} required />
                </div>
                <div>
                  <label className="text-sm text-gray-500 mb-1 block">Telefon</label>
                  <input className="input-field" placeholder="+998 90..." value={form.phone}
                    onChange={e => setForm({...form, phone: e.target.value})} />
                </div>
                <div>
                  <label className="text-sm text-gray-500 mb-1 block">Email</label>
                  <input className="input-field" type="email" placeholder="email@..." value={form.email}
                    onChange={e => setForm({...form, email: e.target.value})} />
                </div>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-outline">Bekor</button>
                <button type="submit" disabled={saving} className="flex-1 btn-primary disabled:opacity-60">
                  {saving ? '⏳ Saqlanmoqda...' : 'Saqlash'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
