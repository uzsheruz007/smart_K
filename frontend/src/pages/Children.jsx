import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { useApi, useAction } from '../hooks/useApi'
import api from '../api/axios'
import { SkeletonTable, SkeletonAttendanceRow, SkeletonStats } from '../components/Skeleton'

const GROUP_COLORS = {
  'Bilimdon':  'bg-primary/10 text-primary',
  'Yulduzcha': 'bg-secondary/10 text-secondary',
  'Kamalak':   'bg-accent/10 text-accent',
  "Erto'plar": 'bg-purple/10 text-purple',
}
const ATT_COLOR = p => p >= 95 ? 'text-green-600 bg-green-100' : p >= 80 ? 'text-yellow-600 bg-yellow-100' : 'text-red-600 bg-red-100'

// ─── ADMIN ────────────────────────────────────────────────────────────────────
function AdminChildrenView() {
  const { data: children, loading: cLoading, refetch } = useApi('/children/')
  const { data: groups,   loading: gLoading }          = useApi('/children/groups/')
  const { run, loading: saving } = useAction()

  const [filter, setFilter]     = useState('Barchasi')
  const [search, setSearch]     = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ first_name:'', last_name:'', group:'', birth_date:'' })

  const groupNames = ['Barchasi', ...(groups?.map(g => g.name) || ['Bilimdon','Yulduzcha','Kamalak',"Erto'plar"])]

  const filtered = (children || []).filter(c => {
    const matchGroup  = filter === 'Barchasi' || c.group_name === filter
    const matchSearch = `${c.first_name} ${c.last_name}`.toLowerCase().includes(search.toLowerCase())
    return matchGroup && matchSearch
  })

  const handleAdd = async (e) => {
    e.preventDefault()
    const groupObj = groups?.find(g => g.name === form.group) || groups?.[0]
    await run(
      () => api.post('/children/', { ...form, group: groupObj?.id }),
      { success: `${form.first_name} ${form.last_name} qo'shildi!` }
    )
    refetch()
    setShowModal(false)
    setForm({ first_name:'', last_name:'', group:'', birth_date:'' })
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {groupNames.map(g => (
            <button key={g} onClick={() => setFilter(g)}
              className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
                filter === g ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-500 hover:bg-primary/10'
              }`}>{g}</button>
          ))}
        </div>
        <button onClick={() => setShowModal(true)} className="btn-secondary flex items-center gap-2">
          + Bola qo'shish
        </button>
      </div>

      <div className="card py-4">
        <input className="input-field" placeholder="🔍 Bolani qidirish..."
          value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {gLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[...Array(4)].map((_,i) => (
            <div key={i} className="card animate-pulse text-center py-4">
              <div className="h-8 bg-gray-200 rounded w-12 mx-auto mb-2" />
              <div className="h-4 bg-gray-200 rounded w-20 mx-auto" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {(groups || []).map((g, i) => {
            const icons = ['🔵','🟠','🟢','🟣']
            return (
              <div key={g.id} className="card py-4 text-center hover:shadow-lg cursor-pointer transition-all"
                onClick={() => setFilter(g.name)}>
                <div className="text-2xl mb-1">{icons[i % 4]}</div>
                <p className="font-fredoka text-3xl font-bold">{g.children_count}</p>
                <p className="text-sm text-gray-500">{g.name}</p>
              </div>
            )
          })}
        </div>
      )}

      {cLoading ? <SkeletonTable rows={6} cols={6} /> : (
        <div className="card overflow-hidden p-0">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-fredoka text-xl text-gray-700">Bolalar ro'yxati ({filtered.length} ta)</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>{['#','Bola','Guruh','Ota-ona','Davomat',''].map(h => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((c, i) => (
                  <tr key={c.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="px-5 py-4 text-gray-400 text-sm">{i+1}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-sky-400 flex items-center justify-center text-white font-bold text-sm">
                          {c.first_name[0]}{c.last_name[0]}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-800">{c.first_name} {c.last_name}</p>
                          <p className="text-xs text-gray-400">{c.birth_date}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${GROUP_COLORS[c.group_name] || 'bg-gray-100 text-gray-600'}`}>
                        {c.group_name}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">{c.parent_name || '—'}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-1.5 w-16">
                          <div className="h-1.5 rounded-full bg-gradient-to-r from-primary to-accent"
                            style={{ width: `${c.attendance_percent}%` }} />
                        </div>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-lg ${ATT_COLOR(c.attendance_percent)}`}>
                          {c.attendance_percent}%
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <button className="text-primary text-sm font-medium hover:underline">Ko'rish</button>
                    </td>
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
            <h3 className="font-fredoka text-2xl text-gray-700 mb-5">🧒 Yangi Bola Qo'shish</h3>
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
              </div>
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Guruh</label>
                <select className="input-field" value={form.group} onChange={e => setForm({...form, group: e.target.value})}>
                  {(groups || []).map(g => <option key={g.id} value={g.name}>{g.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Tug'ilgan sana</label>
                <input className="input-field" type="date" value={form.birth_date}
                  onChange={e => setForm({...form, birth_date: e.target.value})} required />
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

// ─── TEACHER ──────────────────────────────────────────────────────────────────
function TeacherChildrenView() {
  const { user } = useAuth()
  const { data: groups } = useApi('/children/groups/')
  const myGroup = groups?.find(g => g.teacher_name === `${user?.first_name} ${user?.last_name}`) || groups?.[0]
  const { data: kids, loading, refetch } = useApi(myGroup ? `/children/?group=${myGroup.id}` : null, { immediate: !!myGroup })

  const { run } = useAction()
  const [attendance, setAttendance] = useState({})
  const [saved, setSaved] = useState(false)

  const myKids = kids || []
  const att = { ...Object.fromEntries(myKids.map(c => [c.id, true])), ...attendance }
  const presentCount = Object.values(att).filter(Boolean).length

  const toggle = (id) => { setAttendance(prev => ({ ...prev, [id]: !prev[id] })); setSaved(false) }

  const saveAttendance = async () => {
    const today = new Date().toISOString().split('T')[0]
    await run(
      () => Promise.all(
        myKids.map(c =>
          api.post('/children/attendance/', { child: c.id, date: today, is_present: att[c.id] ?? true })
            .catch(() => {})
        )
      ),
      { success: 'Davomat saqlandi!' }
    )
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  if (loading) return (
    <div className="space-y-5 animate-fade-in">
      <div className="h-32 bg-gray-200 animate-pulse rounded-3xl" />
      <SkeletonAttendanceRow count={6} />
    </div>
  )

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="rounded-3xl p-6 text-white shadow-xl"
        style={{ background: 'linear-gradient(135deg,#9BBB59,#4BACC6)' }}>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-fredoka text-2xl font-bold">{myGroup?.name || 'Guruhim'}</h2>
            <p className="text-white/80 text-sm mt-1">{myGroup?.age_group}</p>
          </div>
          <div className="text-right">
            <p className="font-fredoka text-5xl font-bold">
              {Math.round((presentCount / Math.max(myKids.length,1)) * 100)}%
            </p>
            <p className="text-white/80 text-sm">Bugungi davomat</p>
            <p className="text-white/70 text-xs">{presentCount}/{myKids.length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center py-5">
          <p className="font-fredoka text-3xl font-bold text-primary">{myKids.length}</p>
          <p className="text-sm text-gray-500">Jami bolalar</p>
        </div>
        <div className="card text-center py-5">
          <p className="font-fredoka text-3xl font-bold text-accent">{presentCount}</p>
          <p className="text-sm text-gray-500">Bugun keldi</p>
        </div>
        <div className="card text-center py-5">
          <p className="font-fredoka text-3xl font-bold text-danger">{myKids.length - presentCount}</p>
          <p className="text-sm text-gray-500">Kelmadi</p>
        </div>
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-fredoka text-xl text-gray-700">
            📋 Bugungi Davomat — {new Date().toLocaleDateString('uz-UZ')}
          </h3>
          <button onClick={saveAttendance}
            className={`px-5 py-2 rounded-2xl font-semibold text-sm transition-all ${
              saved ? 'bg-green-100 text-green-600' : 'btn-primary'
            }`}>
            {saved ? '✅ Saqlandi!' : '💾 Saqlash'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {myKids.map(child => (
            <div key={child.id} onClick={() => toggle(child.id)}
              className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer select-none transition-all ${
                att[child.id] ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'
              }`}>
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-white font-bold ${
                  att[child.id] ? 'bg-accent' : 'bg-danger'
                }`}>
                  {child.first_name[0]}{child.last_name[0]}
                </div>
                <div>
                  <p className="font-semibold text-gray-800">{child.first_name} {child.last_name}</p>
                  <p className="text-xs text-gray-400">Davomat: {child.attendance_percent}%</p>
                </div>
              </div>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold border-2 bg-white ${
                att[child.id] ? 'border-green-300 text-green-500' : 'border-red-300 text-red-400'
              }`}>
                {att[child.id] ? '✓' : '✗'}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-4 text-center">Bosing → holat o'zgaradi</p>
      </div>
    </div>
  )
}

// ─── PARENT ───────────────────────────────────────────────────────────────────
function ParentChildrenView() {
  const { data: children, loading } = useApi('/children/')
  const myChild = children?.[0]

  const development = [
    { area:'Nutq rivojlanishi',    score:90, icon:'🗣️' },
    { area:'Mantiqiy fikrlash',    score:85, icon:'🧠' },
    { area:'Ijodkorlik',           score:95, icon:'🎨' },
    { area:'Ijtimoiy munosabat',   score:88, icon:'🤝' },
    { area:'Jismoniy rivojlanish', score:92, icon:'🤸' },
  ]

  if (loading) return (
    <div className="space-y-5 animate-fade-in">
      <div className="h-40 bg-gray-200 animate-pulse rounded-3xl" />
      <div className="grid grid-cols-3 gap-4">
        {[...Array(3)].map((_,i) => <div key={i} className="card animate-pulse h-24" />)}
      </div>
    </div>
  )

  if (!myChild) return (
    <div className="text-center py-20 text-gray-400">
      <p className="text-5xl mb-3">🧒</p>
      <p className="font-fredoka text-xl">Farzand ma'lumoti topilmadi</p>
    </div>
  )

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="rounded-3xl p-6 text-white shadow-xl relative overflow-hidden"
        style={{ background:'linear-gradient(135deg,#F79646,#C0504D)' }}>
        <div className="absolute right-4 top-4 opacity-15 text-[100px] select-none">🧒</div>
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center text-4xl flex-shrink-0">🧒</div>
          <div>
            <h2 className="font-fredoka text-3xl font-bold">{myChild.first_name} {myChild.last_name}</h2>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="bg-white/20 text-sm px-3 py-1 rounded-full">🏫 {myChild.group_name}</span>
              <span className="bg-white/20 text-sm px-3 py-1 rounded-full">🎂 {myChild.birth_date}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center py-5">
          <p className="font-fredoka text-3xl font-bold text-accent">{myChild.attendance_percent}%</p>
          <p className="text-sm text-gray-500">Davomat</p>
        </div>
        <div className="card text-center py-5">
          <p className="font-fredoka text-3xl font-bold text-primary">⭐ 4.8</p>
          <p className="text-sm text-gray-500">Baho</p>
        </div>
        <div className="card text-center py-5">
          <p className="font-fredoka text-3xl font-bold text-secondary">🏆 12</p>
          <p className="text-sm text-gray-500">Stikerlar</p>
        </div>
      </div>

      <div className="card">
        <h3 className="font-fredoka text-xl text-gray-700 mb-4">🌟 Rivojlanish Hisoboti</h3>
        <div className="space-y-4">
          {development.map((item, i) => (
            <div key={i}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">{item.icon} {item.area}</span>
                <span className="font-bold text-sm text-primary">{item.score}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2.5">
                <div className="h-2.5 rounded-full transition-all duration-1000"
                  style={{ width:`${item.score}%`, background:'linear-gradient(90deg,#4BACC6,#9BBB59)' }} />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-green-50 rounded-2xl">
          <p className="text-sm text-green-700 font-medium">💬 Tarbiyachining izohi:</p>
          <p className="text-sm text-green-600 mt-1">
            {myChild.first_name} juda faol bola. Barcha sohalarda yaxshi rivojlanmoqda, ayniqsa ijodkorlikda ajralib turadi.
          </p>
        </div>
      </div>
    </div>
  )
}

export default function Children() {
  const { user } = useAuth()
  if (user?.role === 'admin')   return <AdminChildrenView   />
  if (user?.role === 'teacher') return <TeacherChildrenView />
  return                               <ParentChildrenView  />
}
