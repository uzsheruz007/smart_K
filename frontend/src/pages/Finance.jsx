import { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { useApi, useAction } from '../hooks/useApi'
import api from '../api/axios'
import { SkeletonTable } from '../components/Skeleton'

const METHOD_ICONS  = { click:'📱', payme:'💳', naqd:'💵', uzcard:'🏧', '-':'–' }
const METHOD_LABELS = { click:'Click', payme:'Payme', naqd:'Naqd', uzcard:'UzCard', '-':'–' }
const STATUS_INFO   = {
  paid:    { label:"To'langan",   badge:'badge-green',  icon:'✅' },
  pending: { label:'Kutilmoqda', badge:'badge-yellow', icon:'⏳' },
  overdue: { label:'Qarzdor',    badge:'badge-red',    icon:'❌' },
}

// ─── ADMIN ────────────────────────────────────────────────────────────────────
function AdminFinanceView() {
  const { data: payments, loading, refetch } = useApi('/finance/')
  const { run, loading: saving } = useAction()

  const [filter, setFilter]     = useState('barchasi')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ child:'', month:'Yanvar', amount:'700000', method:'naqd' })

  const list = payments || []
  const filtered = filter === 'barchasi' ? list : list.filter(p => p.status === filter)

  const totalPaid    = list.filter(p => p.status === 'paid').reduce((s, p) => s + Number(p.amount), 0)
  const pendingCount = list.filter(p => p.status === 'pending').length
  const overdueCount = list.filter(p => p.status === 'overdue').length
  const totalAll     = list.reduce((s, p) => s + Number(p.amount), 0)
  const paidPct      = totalAll ? Math.round(totalPaid / totalAll * 100) : 0

  const handleAdd = async (e) => {
    e.preventDefault()
    await run(
      () => api.post('/finance/', { ...form, year: 2026, status: 'paid' }),
      { success: "To'lov saqlandi!" }
    )
    refetch()
    setShowModal(false)
    setForm({ child:'', month:'Yanvar', amount:'700000', method:'naqd' })
  }

  const confirmPayment = async (id) => {
    await run(
      () => api.patch(`/finance/${id}/`, { status: 'paid', paid_at: new Date().toISOString() }),
      { success: "To'lov tasdiqlandi!" }
    )
    refetch()
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label:'Jami yig\'ilgan',   value:`${(totalPaid/1000000).toFixed(1)} M so'm`, grad:'linear-gradient(135deg,#9BBB59,#4ade80)' },
          { label:'Kutilmoqda',        value:`${pendingCount} ta`,                        grad:'linear-gradient(135deg,#4BACC6,#38bdf8)' },
          { label:'Qarzdorlar',        value:`${overdueCount} ta`,                        grad:'linear-gradient(135deg,#C0504D,#f87171)' },
          { label:'Bajarilish',        value:`${paidPct}%`,                               grad:'linear-gradient(135deg,#F79646,#fbbf24)' },
        ].map((c,i) => (
          <div key={i} className="card text-white" style={{ background: c.grad }}>
            <p className="text-white/80 text-sm">{c.label}</p>
            <p className="font-fredoka text-3xl font-bold mt-1">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-fredoka text-lg text-gray-700">📊 To'lov holati</h3>
          <span className="font-bold text-accent">{paidPct}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div className="h-3 rounded-full transition-all duration-1000"
            style={{ width:`${paidPct}%`, background:'linear-gradient(90deg,#9BBB59,#4BACC6)' }} />
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>Yig'ildi: {totalPaid.toLocaleString()} so'm</span>
          <span>Qoldi: {(totalAll - totalPaid).toLocaleString()} so'm</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2 flex-wrap">
          {[['barchasi','Barchasi'],['paid',"✅ To'langan"],['pending','⏳ Kutilmoqda'],['overdue','❌ Qarzdor']].map(([v,l]) => (
            <button key={v} onClick={() => setFilter(v)}
              className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
                filter === v ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-500 hover:bg-primary/10'
              }`}>{l}</button>
          ))}
        </div>
        <button onClick={() => setShowModal(true)} className="btn-accent flex items-center gap-2">
          + To'lov qo'shish
        </button>
      </div>

      {loading ? <SkeletonTable rows={6} cols={7} /> : (
        <div className="card overflow-hidden p-0">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-fredoka text-xl text-gray-700">To'lovlar tarixi ({filtered.length} ta)</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>{['Ota-ona','Bola','Oy','Summa','Usul','Holat',''].map(h => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(p => (
                  <tr key={p.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm"
                          style={{ background:'linear-gradient(135deg,#F79646,#fbbf24)' }}>
                          {(p.parent_name || 'A')[0]}
                        </div>
                        <span className="font-semibold text-sm">{p.parent_name || '—'}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">{p.child_name}</td>
                    <td className="px-5 py-4 text-sm text-gray-600">{p.month} {p.year}</td>
                    <td className="px-5 py-4">
                      <span className="font-bold">{Number(p.amount).toLocaleString()}</span>
                      <span className="text-gray-400 text-xs ml-1">so'm</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {METHOD_ICONS[p.method]} {METHOD_LABELS[p.method]}
                    </td>
                    <td className="px-5 py-4">
                      <span className={STATUS_INFO[p.status].badge}>
                        {STATUS_INFO[p.status].icon} {STATUS_INFO[p.status].label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {p.status !== 'paid' && (
                        <button onClick={() => confirmPayment(p.id)}
                          className="text-primary text-sm font-medium hover:underline">Tasdiqlash</button>
                      )}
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
            <h3 className="font-fredoka text-2xl text-gray-700 mb-5">💰 Yangi To'lov</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Bola ID</label>
                <input className="input-field" type="number" placeholder="Bola ID raqami" value={form.child}
                  onChange={e => setForm({...form, child: e.target.value})} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-gray-500 mb-1 block">Oy</label>
                  <select className="input-field" value={form.month} onChange={e => setForm({...form, month: e.target.value})}>
                    {['Yanvar','Fevral','Mart','Aprel','May','Iyun'].map(m => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-500 mb-1 block">Usul</label>
                  <select className="input-field" value={form.method} onChange={e => setForm({...form, method: e.target.value})}>
                    <option value="naqd">💵 Naqd</option>
                    <option value="click">📱 Click</option>
                    <option value="payme">💳 Payme</option>
                    <option value="uzcard">🏧 UzCard</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Summa</label>
                <input className="input-field" type="number" value={form.amount}
                  onChange={e => setForm({...form, amount: e.target.value})} />
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 btn-outline">Bekor</button>
                <button type="submit" disabled={saving} className="flex-1 btn-accent disabled:opacity-60">
                  {saving ? '⏳...' : 'Saqlash'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── PARENT ───────────────────────────────────────────────────────────────────
function ParentFinanceView() {
  const { data: payments, loading } = useApi('/finance/')
  const [showPayModal, setShowPayModal] = useState(false)
  const [payMethod, setPayMethod] = useState('click')
  const [selectedPayment, setSelectedPayment] = useState(null)

  const list = payments || []
  const totalPaid   = list.filter(p => p.status === 'paid').reduce((s,p) => s + Number(p.amount), 0)
  const nextPayment = list.find(p => p.status === 'pending')
  const overdueCount = list.filter(p => p.status === 'overdue').length

  const handlePay = () => {
    setShowPayModal(false)
    toast.success("To'lov muvaffaqiyatli amalga oshirildi! ✅")
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="rounded-3xl p-6 text-white shadow-xl relative overflow-hidden"
        style={{ background:'linear-gradient(135deg,#F79646,#C0504D)' }}>
        <div className="absolute right-4 top-4 opacity-15 text-[100px] select-none">💰</div>
        <h2 className="font-fredoka text-2xl font-bold">Mening To'lovlarim</h2>
        <div className="flex gap-3 mt-4 flex-wrap">
          <span className="bg-white/20 text-sm px-3 py-1 rounded-full">✅ {list.filter(p=>p.status==='paid').length} ta to'langan</span>
          {overdueCount > 0 && <span className="bg-red-400/40 text-sm px-3 py-1 rounded-full">❌ {overdueCount} ta qarzdor</span>}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center py-5">
          <p className="font-fredoka text-3xl font-bold text-accent">{(totalPaid/1000000).toFixed(1)} M</p>
          <p className="text-sm text-gray-500">Jami to'langan</p>
        </div>
        <div className="card text-center py-5">
          <p className="font-fredoka text-3xl font-bold text-primary">{list.filter(p=>p.status==='paid').length}</p>
          <p className="text-sm text-gray-500">To'langan oylar</p>
        </div>
        <div className="card text-center py-5">
          <p className={`font-fredoka text-3xl font-bold ${overdueCount > 0 ? 'text-danger' : 'text-accent'}`}>
            {overdueCount > 0 ? overdueCount : '✓'}
          </p>
          <p className="text-sm text-gray-500">{overdueCount > 0 ? 'Qarzdor' : 'Hammasi yaxshi'}</p>
        </div>
      </div>

      {nextPayment && (
        <div className="p-5 bg-orange-50 border-2 border-orange-200 rounded-3xl flex items-start justify-between gap-4">
          <div>
            <h3 className="font-fredoka text-xl text-orange-700">⚠️ Kutilayotgan to'lov</h3>
            <p className="text-orange-600 mt-1">{nextPayment.month} {nextPayment.year}</p>
            <p className="font-bold text-orange-800 text-xl mt-1">{Number(nextPayment.amount).toLocaleString()} so'm</p>
          </div>
          <button onClick={() => { setSelectedPayment(nextPayment); setShowPayModal(true) }}
            className="px-5 py-3 rounded-2xl font-bold text-white flex-shrink-0"
            style={{ background:'linear-gradient(135deg,#F79646,#C0504D)' }}>
            💳 To'lash
          </button>
        </div>
      )}

      {loading ? <SkeletonTable rows={4} cols={5} /> : (
        <div className="card overflow-hidden p-0">
          <div className="p-5 border-b border-gray-100">
            <h3 className="font-fredoka text-xl text-gray-700">To'lovlar tarixi</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>{["Oy","Summa","To'lov usuli","Holat",""].map(h => (
                  <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-gray-400 uppercase">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {list.map(p => (
                  <tr key={p.id} className={`transition-colors ${
                    p.status==='overdue'?'bg-red-50/50':p.status==='pending'?'bg-orange-50/50':'hover:bg-gray-50'
                  }`}>
                    <td className="px-5 py-4 font-semibold text-gray-800">{p.month} {p.year}</td>
                    <td className="px-5 py-4">
                      <span className="font-bold">{Number(p.amount).toLocaleString()}</span>
                      <span className="text-gray-400 text-xs ml-1">so'm</span>
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600">
                      {p.method && p.method !== '-' ? `${METHOD_ICONS[p.method]} ${METHOD_LABELS[p.method]}` : '–'}
                    </td>
                    <td className="px-5 py-4">
                      <span className={STATUS_INFO[p.status]?.badge || 'badge-yellow'}>
                        {STATUS_INFO[p.status]?.icon} {STATUS_INFO[p.status]?.label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {p.status !== 'paid' && (
                        <button onClick={() => { setSelectedPayment(p); setShowPayModal(true) }}
                          className="text-secondary text-sm font-semibold hover:underline">To'lash →</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showPayModal && selectedPayment && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowPayModal(false)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6" onClick={e => e.stopPropagation()}>
            <h3 className="font-fredoka text-2xl text-gray-700 mb-2">💳 To'lov qilish</h3>
            <p className="text-gray-500 text-sm mb-4">{selectedPayment.month} {selectedPayment.year}</p>
            <div className="p-4 bg-orange-50 rounded-2xl text-center mb-5">
              <p className="text-gray-500 text-sm">To'lov summasi</p>
              <p className="font-fredoka text-4xl font-bold text-secondary">
                {Number(selectedPayment.amount).toLocaleString()} so'm
              </p>
            </div>
            <p className="text-sm text-gray-600 mb-3">To'lov usulini tanlang:</p>
            <div className="grid grid-cols-2 gap-3 mb-5">
              {[['click','📱 Click'],['payme','💳 Payme'],['naqd','💵 Naqd'],['uzcard','🏧 UzCard']].map(([v,l]) => (
                <button key={v} onClick={() => setPayMethod(v)}
                  className={`p-3 rounded-2xl border-2 font-medium text-sm transition-all ${
                    payMethod === v ? 'border-secondary bg-orange-50 text-secondary' : 'border-gray-200 text-gray-600 hover:border-secondary'
                  }`}>{l}</button>
              ))}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowPayModal(false)} className="flex-1 btn-outline">Bekor</button>
              <button onClick={handlePay}
                className="flex-1 font-semibold text-white py-2.5 rounded-2xl"
                style={{ background:'linear-gradient(135deg,#F79646,#C0504D)' }}>
                To'lash ✓
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Finance() {
  const { user } = useAuth()
  return user?.role === 'admin' ? <AdminFinanceView /> : <ParentFinanceView />
}
