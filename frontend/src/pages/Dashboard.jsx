import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { useApi } from '../hooks/useApi'
import api from '../api/axios'
import StatsCard from '../components/StatsCard'
import { SkeletonStats, SkeletonBanner, SkeletonCard } from '../components/Skeleton'

// ─── ADMIN ────────────────────────────────────────────────────────────────────
function AdminDashboard({ user }) {
  const navigate = useNavigate()
  const { data: stats, loading } = useApi('/children/stats/')
  const { data: menuData }       = useApi('/documents/menu/?week=1')
  const { data: payments }       = useApi('/finance/')

  const menuItems = menuData?.slice(0, 3) || []
  const recentPayments = payments?.slice(0, 3) || []

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="rounded-3xl p-6 text-white relative overflow-hidden shadow-xl"
        style={{ background: 'linear-gradient(135deg,#1F497D 0%,#4BACC6 100%)' }}>
        <div className="absolute right-0 top-0 opacity-10 text-[120px] leading-none select-none">👑</div>
        <h2 className="font-fredoka text-3xl font-bold mb-1">Xush kelibsiz, {user?.first_name}! 👋</h2>
        <p className="text-white/80">Tizimni to'liq nazorat qilishingiz mumkin</p>
        <div className="flex gap-3 mt-4 flex-wrap">
          <span className="bg-white/20 text-sm px-3 py-1 rounded-full">👑 Administrator</span>
          <span className="bg-white/20 text-sm px-3 py-1 rounded-full">🏫 To'liq boshqaruv</span>
        </div>
      </div>

      {loading ? <SkeletonStats /> : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard icon="🧒" value={stats?.total_children ?? '—'} label="Jami Bolalar"    color="primary"   trend="↑ O'smoqda" />
          <StatsCard icon="👩‍🏫" value={14}                            label="Xodimlar"       color="secondary" trend="Faol holda" />
          <StatsCard icon="📊" value={`${stats?.today_attendance ?? 0}%`} label="Bugungi Davomat" color="accent" />
          <StatsCard icon="⭐" value="4.9"                             label="Reyting"        color="purple"    trend="Ota-onalar bahosi" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-fredoka text-xl text-gray-700">🍱 Haftalik Menyu</h3>
            <button onClick={() => navigate('/menu')} className="text-primary text-sm font-semibold hover:underline">Ko'proq →</button>
          </div>
          {menuItems.length === 0 ? (
            <div className="space-y-3">
              {[...Array(3)].map((_,i) => (
                <div key={i} className="animate-pulse flex gap-4">
                  <div className="h-4 bg-gray-200 rounded w-24" />
                  <div className="h-4 bg-gray-200 rounded w-32" />
                  <div className="h-4 bg-gray-200 rounded w-28" />
                  <div className="h-4 bg-gray-200 rounded w-20" />
                </div>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr>{['Kun','Nonushta','Tushlik','Polden'].map(h=>(
                  <th key={h} className="text-left pb-3 text-gray-400 font-medium">{h}</th>
                ))}</tr></thead>
                <tbody className="divide-y divide-gray-50">
                  {menuItems.map((item, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="py-3 font-semibold text-gray-700 capitalize">{item.day}</td>
                      <td className="py-3 text-gray-600">{item.breakfast}</td>
                      <td className="py-3 text-gray-600">{item.lunch}</td>
                      <td className="py-3 text-gray-600">{item.snack}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-fredoka text-xl text-gray-700">💰 Oxirgi To'lovlar</h3>
            <button onClick={() => navigate('/finance')} className="text-primary text-sm font-semibold hover:underline">Batafsil →</button>
          </div>
          {recentPayments.length === 0 ? (
            <div className="space-y-3">
              {[...Array(3)].map((_,i) => (
                <div key={i} className="animate-pulse p-3 bg-gray-50 rounded-2xl">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {recentPayments.map((p, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
                  <div>
                    <p className="font-semibold text-sm text-gray-800">{p.parent_name || p.parent}</p>
                    <p className="text-xs text-gray-400">{p.child_name}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm">{Number(p.amount).toLocaleString()}</p>
                    <span className={p.status === 'paid' ? 'badge-green' : p.status === 'overdue' ? 'badge-red' : 'badge-yellow'}>
                      {p.status === 'paid' ? '✅' : p.status === 'overdue' ? '❌' : '⏳'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h3 className="font-fredoka text-xl text-gray-700 mb-4">⚡ Tezkor Harakatlar</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon:'🧒', label:"Bola qo'shish",  path:'/children', color:'bg-primary/10 text-primary'   },
            { icon:'👩‍🏫', label:'Tarbiyachilar',  path:'/teachers', color:'bg-accent/10 text-accent'     },
            { icon:'💬', label:'Chat',            path:'/chat',     color:'bg-secondary/10 text-secondary'},
            { icon:'💰', label:"To'lovlar",       path:'/finance',  color:'bg-purple/10 text-purple'      },
          ].map((item,i) => (
            <button key={i} onClick={() => navigate(item.path)}
              className={`p-4 rounded-2xl ${item.color} flex flex-col items-center gap-2 hover:scale-105 transition-transform`}>
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-semibold text-center">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── TEACHER ──────────────────────────────────────────────────────────────────
function TeacherDashboard({ user }) {
  const navigate = useNavigate()
  const { data: groups,   loading: gLoading } = useApi('/children/groups/')
  const { data: allKids,  loading: kLoading } = useApi('/children/')
  const { data: messages, loading: mLoading } = useApi('/communication/messages/')

  const myGroup = groups?.find(g => g.teacher_name === `${user?.first_name} ${user?.last_name}`)
                  || groups?.[0]
  const myKids  = allKids?.filter(c => c.group === myGroup?.id) || []

  const presentCount = myKids.filter(c => c.attendance_percent >= 80).length
  const absentCount  = myKids.length - presentCount

  const schedule = [
    { time:'09:00', lesson:"Rivojlantiruvchi mashg'ulot", icon:'🧠' },
    { time:'10:00', lesson:"O'qish va yozish asoslari",   icon:'📚' },
    { time:'11:00', lesson:'Jismoniy tarbiya',            icon:'🤸' },
    { time:'14:00', lesson:'Badiiy ijod',                 icon:'🎨' },
    { time:'15:00', lesson:"Erkin o'yin",                 icon:'🎮' },
  ]

  const loading = gLoading || kLoading

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="rounded-3xl p-6 text-white relative overflow-hidden shadow-xl"
        style={{ background:'linear-gradient(135deg,#9BBB59 0%,#4BACC6 100%)' }}>
        <div className="absolute right-0 top-0 opacity-10 text-[110px] leading-none select-none">👩‍🏫</div>
        <h2 className="font-fredoka text-3xl font-bold mb-1">Xush kelibsiz, {user?.first_name}! 🌿</h2>
        <p className="text-white/80">Bugun sizning guruhingiz bilan ajoyib kun</p>
        <div className="flex gap-3 mt-4 flex-wrap">
          <span className="bg-white/20 text-sm px-3 py-1 rounded-full">👩‍🏫 Tarbiyachi</span>
          {myGroup && <span className="bg-white/20 text-sm px-3 py-1 rounded-full">🧒 {myGroup.name}</span>}
        </div>
      </div>

      {loading ? <SkeletonStats /> : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard icon="🧒" value={myKids.length}  label="Guruh bolalari"  color="primary"   />
          <StatsCard icon="✅" value={presentCount}    label="Faol bolalar"    color="accent"    />
          <StatsCard icon="❌" value={absentCount}     label="Muammoli davomat" color="danger"    />
          <StatsCard icon="📊" value={`${myGroup?.children_count ?? myKids.length}/${myGroup?.capacity ?? 20}`} label="Band/Sig'im" color="secondary" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-fredoka text-xl text-gray-700">
              📋 {myGroup ? myGroup.name : ''} Guruhi Bolalari
            </h3>
            <button onClick={() => navigate('/children')} className="text-primary text-sm font-semibold hover:underline">
              Davomat belgilash →
            </button>
          </div>
          {kLoading ? (
            <div className="space-y-3">
              {[...Array(5)].map((_,i) => (
                <div key={i} className="animate-pulse flex items-center justify-between p-3 bg-gray-50 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-gray-200 rounded-xl" />
                    <div className="h-4 bg-gray-200 rounded w-32" />
                  </div>
                  <div className="h-7 bg-gray-200 rounded-full w-20" />
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {myKids.map(child => (
                <div key={child.id} className={`flex items-center justify-between p-3 rounded-2xl ${
                  child.attendance_percent >= 80 ? 'bg-green-50' : 'bg-red-50'
                }`}>
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm ${
                      child.attendance_percent >= 80 ? 'bg-accent' : 'bg-danger'
                    }`}>{child.first_name[0]}{child.last_name[0]}</div>
                    <span className="font-medium text-sm text-gray-800">{child.first_name} {child.last_name}</span>
                  </div>
                  <span className={child.attendance_percent >= 80 ? 'badge-green' : 'badge-red'}>
                    {child.attendance_percent}%
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-fredoka text-xl text-gray-700">💬 Xabarlar</h3>
            <button onClick={() => navigate('/chat')} className="text-primary text-sm font-semibold hover:underline">Chat →</button>
          </div>
          {mLoading ? (
            <div className="space-y-3">{[...Array(3)].map((_,i)=>(
              <div key={i} className="animate-pulse p-3 bg-gray-50 rounded-2xl">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"/>
                <div className="h-3 bg-gray-200 rounded w-full"/>
              </div>
            ))}</div>
          ) : messages?.length > 0 ? (
            <div className="space-y-3">
              {messages.slice(0,4).map((msg,i) => (
                <div key={i} className="p-3 bg-blue-50 border border-blue-100 rounded-2xl">
                  <p className="font-semibold text-sm text-gray-800">{msg.sender_name}</p>
                  <p className="text-sm text-gray-600 line-clamp-2 mt-1">{msg.text}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-gray-400 py-8">
              <p className="text-3xl mb-2">💬</p>
              <p className="text-sm">Hali xabar yo'q</p>
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h3 className="font-fredoka text-xl text-gray-700 mb-4">📅 Bugungi Dars Jadvali</h3>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {schedule.map((item,i) => (
            <div key={i} className="p-4 bg-gray-50 rounded-2xl text-center hover:bg-primary/5 transition-colors">
              <span className="text-3xl">{item.icon}</span>
              <p className="font-bold text-primary mt-2 text-sm">{item.time}</p>
              <p className="text-xs text-gray-600 mt-1 leading-tight">{item.lesson}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── PARENT ───────────────────────────────────────────────────────────────────
function ParentDashboard({ user }) {
  const navigate = useNavigate()
  const { data: children, loading: cLoading } = useApi('/children/')
  const { data: payments, loading: pLoading } = useApi('/finance/')

  const myChild    = children?.[0]
  const myPayments = payments?.slice(0,4) || []
  const nextPayment = myPayments.find(p => p.status === 'pending')

  const activities = [
    { icon:'🎨', text:"Rasm darsida 'Bahor' suratini chizdi",        time:'Bugun'       },
    { icon:'🔢', text:"1 dan 20 gacha hisoblashni o'rgandi",         time:'Kecha'       },
    { icon:'🇬🇧', text:"Inglizcha ranglarni aytdi: red, blue, green", time:'2 kun oldin' },
    { icon:'🤸', text:"Jismoniy tarbiyada eng faol bo'ldi",          time:'3 kun oldin' },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="rounded-3xl p-6 text-white relative overflow-hidden shadow-xl"
        style={{ background:'linear-gradient(135deg,#F79646 0%,#C0504D 100%)' }}>
        <div className="absolute right-0 top-0 opacity-10 text-[110px] leading-none select-none">👨‍👩‍👧</div>
        <h2 className="font-fredoka text-3xl font-bold mb-1">Xush kelibsiz, {user?.first_name}! 🌸</h2>
        <p className="text-white/80">Farzandingizning maktabgacha ta'limdagi holati</p>
      </div>

      {cLoading ? (
        <div className="card animate-pulse">
          <div className="flex gap-5 items-center">
            <div className="w-20 h-20 bg-gray-200 rounded-3xl flex-shrink-0" />
            <div className="flex-1">
              <div className="h-6 bg-gray-200 rounded w-1/2 mb-3" />
              <div className="h-4 bg-gray-200 rounded w-3/4" />
            </div>
          </div>
        </div>
      ) : myChild && (
        <div className="card">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-lg flex-shrink-0"
              style={{ background:'linear-gradient(135deg,#F79646,#C0504D)' }}>🧒</div>
            <div className="flex-1">
              <h3 className="font-fredoka text-2xl text-gray-800">{myChild.first_name} {myChild.last_name}</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                <span className="badge-blue">🏫 {myChild.group_name}</span>
                <span className="badge-green">👩‍🏫 {myChild.parent_name || 'Tarbiyachi'}</span>
              </div>
            </div>
            <div className="flex flex-col items-center p-4 bg-green-50 rounded-2xl min-w-[100px]">
              <p className="font-fredoka text-4xl font-bold text-accent">{myChild.attendance_percent}%</p>
              <p className="text-xs text-gray-500 text-center mt-1">Davomat</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-fredoka text-xl text-gray-700">🌟 So'nggi Faoliyat</h3>
          </div>
          <div className="space-y-3">
            {activities.map((a,i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-2xl">
                <span className="text-2xl flex-shrink-0">{a.icon}</span>
                <div>
                  <p className="text-sm text-gray-700 leading-snug">{a.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-fredoka text-xl text-gray-700">💰 To'lovlarim</h3>
            <button onClick={() => navigate('/finance')} className="text-primary text-sm font-semibold hover:underline">Batafsil →</button>
          </div>
          {nextPayment && (
            <div className="p-3 bg-orange-50 border border-orange-200 rounded-2xl mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-orange-700">⚠️ {nextPayment.month} {nextPayment.year} to'lovi kutilmoqda</p>
                <p className="font-bold text-orange-800">{Number(nextPayment.amount).toLocaleString()} so'm</p>
              </div>
              <button onClick={() => navigate('/finance')}
                className="text-xs font-bold text-white px-3 py-2 rounded-xl"
                style={{ background:'linear-gradient(135deg,#F79646,#C0504D)' }}>
                To'lash →
              </button>
            </div>
          )}
          {pLoading ? (
            <div className="space-y-2">{[...Array(3)].map((_,i)=>(
              <div key={i} className="animate-pulse flex justify-between py-3 border-b border-gray-50">
                <div className="h-4 bg-gray-200 rounded w-24"/>
                <div className="h-4 bg-gray-200 rounded w-20"/>
              </div>
            ))}</div>
          ) : (
            <div className="space-y-2">
              {myPayments.map((p,i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50">
                  <p className="text-sm font-medium text-gray-700">{p.month} {p.year}</p>
                  <span className={p.status==='paid'?'badge-green':p.status==='overdue'?'badge-red':'badge-yellow'}>
                    {p.status==='paid'?'✅ To\'langan':p.status==='overdue'?'❌ Qarzdor':'⏳ Kutilmoqda'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card">
        <h3 className="font-fredoka text-xl text-gray-700 mb-4">⚡ Tezkor Harakatlar</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { icon:'💬', label:"Tarbiyachi bilan gaplash", path:'/chat',    color:'bg-primary/10 text-primary'    },
            { icon:'💰', label:"To'lov qilish",             path:'/finance', color:'bg-secondary/10 text-secondary' },
            { icon:'🚀', label:'Kurslarga yozilish',         path:'/courses', color:'bg-accent/10 text-accent'      },
            { icon:'🎬', label:"Ta'lim materiallari",        path:'/media',   color:'bg-purple/10 text-purple'      },
          ].map((item,i) => (
            <button key={i} onClick={() => navigate(item.path)}
              className={`p-4 rounded-2xl ${item.color} flex flex-col items-center gap-2 hover:scale-105 transition-transform`}>
              <span className="text-2xl">{item.icon}</span>
              <span className="text-xs font-semibold text-center">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  if (user?.role === 'admin')   return <AdminDashboard   user={user} />
  if (user?.role === 'teacher') return <TeacherDashboard user={user} />
  return                               <ParentDashboard  user={user} />
}
