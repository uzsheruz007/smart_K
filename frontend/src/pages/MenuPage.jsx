import { useState } from 'react'
import toast from 'react-hot-toast'
import { useApi, useAction } from '../hooks/useApi'
import api from '../api/axios'

const DAYS_ORDER = ['dushanba','seshanba','chorshanba','payshanba','juma']
const DAY_UZ = { dushanba:'Dushanba', seshanba:'Seshanba', chorshanba:'Chorshanba', payshanba:'Payshanba', juma:'Juma' }

export default function MenuPage() {
  const { data: menuData, loading, refetch } = useApi('/documents/menu/?week=1')
  const { run, loading: saving } = useAction()

  const [editing, setEditing]   = useState(null)
  const [editForm, setEditForm] = useState({})

  const menu = menuData
    ? DAYS_ORDER.map(day => menuData.find(m => m.day === day)).filter(Boolean)
    : []

  const todayDay = DAYS_ORDER[new Date().getDay() - 1]
  const todayMenu = menu.find(m => m.day === todayDay) || menu[0]

  const startEdit = (item) => { setEditing(item); setEditForm({ ...item }) }

  const saveEdit = async () => {
    await run(
      () => api.patch(`/documents/menu/${editing.id}/`, {
        breakfast: editForm.breakfast,
        lunch: editForm.lunch,
        snack: editForm.snack,
      }),
      { success: `${DAY_UZ[editing.day]} menyusi saqlandi!` }
    )
    refetch()
    setEditing(null)
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Today's featured */}
      <div className="rounded-3xl overflow-hidden shadow-xl"
        style={{ background:'linear-gradient(135deg,#F79646 0%,#ff6b35 100%)' }}>
        <div className="p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-4xl">🍱</span>
            <div>
              <h2 className="font-fredoka text-2xl font-bold">Bugungi Menyu</h2>
              <p className="text-white/80 text-sm">
                {todayDay ? DAY_UZ[todayDay] : 'Dam olish kuni'} • {new Date().toLocaleDateString('uz-UZ')}
              </p>
            </div>
          </div>
          {loading ? (
            <div className="grid grid-cols-3 gap-4">
              {[...Array(3)].map((_,i) => (
                <div key={i} className="bg-white/20 rounded-2xl p-3 animate-pulse">
                  <div className="h-6 bg-white/30 rounded mb-2" />
                  <div className="h-4 bg-white/20 rounded" />
                </div>
              ))}
            </div>
          ) : todayMenu ? (
            <div className="grid grid-cols-3 gap-4">
              {[
                { icon:'☀️', label:'Nonushta', val: todayMenu.breakfast },
                { icon:'🍽️', label:'Tushlik',  val: todayMenu.lunch    },
                { icon:'🍎', label:'Polden',   val: todayMenu.snack    },
              ].map((item,i) => (
                <div key={i} className="bg-white/20 rounded-2xl p-3 text-center">
                  <div className="text-2xl mb-1">{item.icon}</div>
                  <p className="text-xs font-semibold text-white/80 mb-1">{item.label}</p>
                  <p className="text-xs text-white font-medium">{item.val}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-white/80">Bugun dam olish kuni 🎉</p>
          )}
        </div>
      </div>

      {/* Nutrition info */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon:'🔥', label:"O'rtacha Kaloriya", value:'~1,220 kcal', color:'text-orange-500' },
          { icon:'🥦', label:'Vitaminlar',         value:'A, B, C, D',  color:'text-green-500'  },
          { icon:'🥛', label:'Oqsil',              value:'Yetarli',     color:'text-blue-500'   },
        ].map((item,i) => (
          <div key={i} className="card text-center py-5">
            <span className="text-3xl">{item.icon}</span>
            <p className={`font-fredoka text-xl font-bold ${item.color} mt-2`}>{item.value}</p>
            <p className="text-xs text-gray-400">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Full table */}
      <div className="card overflow-hidden p-0">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-fredoka text-xl text-gray-700">📅 Haftalik Boyitilgan Taomnoma</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase">Kun</th>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase">☀️ Nonushta</th>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase">🍽️ Tushlik</th>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase">🍎 Polden</th>
                <th className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [...Array(5)].map((_,i) => (
                  <tr key={i}>
                    {[...Array(5)].map((_,j) => (
                      <td key={j} className="px-5 py-4">
                        <div className="h-4 bg-gray-200 animate-pulse rounded w-24" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : menu.map(item => (
                <tr key={item.id} className={`transition-colors ${
                  item.day === todayDay ? 'bg-orange-50' : 'hover:bg-blue-50/20'
                }`}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      {item.day === todayDay && <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />}
                      <span className={`font-semibold ${item.day === todayDay ? 'text-secondary' : 'text-gray-700'}`}>
                        {DAY_UZ[item.day]}
                        {item.day === todayDay && <span className="text-xs font-normal text-gray-400 ml-2">(Bugun)</span>}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-sm text-gray-600">{item.breakfast}</td>
                  <td className="px-5 py-4 text-sm text-gray-600">{item.lunch}</td>
                  <td className="px-5 py-4 text-sm text-gray-600">{item.snack}</td>
                  <td className="px-5 py-4">
                    <button onClick={() => startEdit(item)}
                      className="text-primary text-sm font-medium hover:underline">
                      Tahrirlash
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setEditing(null)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <h3 className="font-fredoka text-2xl text-gray-700 mb-5">🍱 {DAY_UZ[editing.day]} Menyusini Tahrirlash</h3>
            <div className="space-y-4">
              {[['breakfast','☀️ Nonushta'],['lunch','🍽️ Tushlik'],['snack','🍎 Polden']].map(([field,label]) => (
                <div key={field}>
                  <label className="text-sm text-gray-500 mb-1 block">{label}</label>
                  <input className="input-field" value={editForm[field] || ''}
                    onChange={e => setEditForm({...editForm, [field]: e.target.value})} />
                </div>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setEditing(null)} className="flex-1 btn-outline">Bekor</button>
              <button onClick={saveEdit} disabled={saving} className="flex-1 btn-secondary disabled:opacity-60">
                {saving ? '⏳...' : 'Saqlash'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
