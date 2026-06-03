import { useState } from 'react'
import toast from 'react-hot-toast'
import { useApi, useAction } from '../hooks/useApi'
import api from '../api/axios'
import { SkeletonGrid } from '../components/Skeleton'

const TYPE_LABELS  = { davomat:'Davomat', reja:'Ish reja', dastur:"O'quv dastur", hisobot:'Hisobot', boshqa:'Boshqa' }
const STATUS_COLORS = { "To'liq":'badge-green', Tayyor:'badge-blue', Tasdiqlangan:'badge-green', Yangilangan:'badge-yellow', Faol:'badge-green', Arxiv:'bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-sm font-semibold' }

const MOCK_ATTENDANCE = [
  { name:'Umar A.',   mon:true,  tue:true,  wed:true,  thu:false, fri:true  },
  { name:'Anas K.',   mon:true,  tue:false, wed:true,  thu:true,  fri:true  },
  { name:'Omina S.',  mon:true,  tue:true,  wed:true,  thu:true,  fri:true  },
  { name:'Jasur B.',  mon:false, tue:true,  wed:false, thu:true,  fri:true  },
]

export default function Documents() {
  const { data: docs, loading, refetch } = useApi('/documents/')
  const { run } = useAction()

  const [filter, setFilter]     = useState('barchasi')
  const [activeDoc, setActiveDoc] = useState(null)

  const list = docs || []
  const filtered = filter === 'barchasi' ? list : list.filter(d => d.doc_type === filter)

  const handleDownload = (doc) => {
    toast.success(`"${doc.title}" yuklab olinmoqda...`)
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="flex flex-wrap gap-2">
        {[{v:'barchasi',l:'Barchasi'},{v:'davomat',l:'Davomat'},{v:'reja',l:'Ish reja'},
          {v:'dastur',l:"O'quv dastur"},{v:'hisobot',l:'Hisobot'}].map(({v,l}) => (
          <button key={v} onClick={() => setFilter(v)}
            className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
              filter === v ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-500 hover:bg-primary/10'
            }`}>{l}</button>
        ))}
      </div>

      {filter === 'davomat' && (
        <div className="card">
          <h3 className="font-fredoka text-xl text-gray-700 mb-4">📊 Davomat Jurnali</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold text-gray-500">Ism</th>
                  {['Dush','Sesh','Chor','Pay','Juma'].map(d => (
                    <th key={d} className="text-center px-3 py-3 font-semibold text-gray-500 text-xs">{d}</th>
                  ))}
                  <th className="text-center px-4 py-3 font-semibold text-gray-500">%</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {MOCK_ATTENDANCE.map((row, i) => {
                  const days = [row.mon,row.tue,row.wed,row.thu,row.fri]
                  const pct  = Math.round(days.filter(Boolean).length / days.length * 100)
                  return (
                    <tr key={i} className="hover:bg-blue-50/30">
                      <td className="px-4 py-3 font-medium text-gray-800">{row.name}</td>
                      {days.map((d,j) => (
                        <td key={j} className="text-center px-3 py-3">
                          <span className={`w-7 h-7 rounded-full flex items-center justify-center mx-auto text-xs font-bold ${
                            d ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'
                          }`}>{d ? '✓' : '✗'}</span>
                        </td>
                      ))}
                      <td className="text-center px-4 py-3">
                        <span className={pct >= 80 ? 'badge-green' : 'badge-red'}>{pct}%</span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          <button className="btn-primary mt-4" onClick={() => toast.success('Davomat tahrirlash rejimi')}>
            📋 Tahrirlash
          </button>
        </div>
      )}

      {loading ? <SkeletonGrid count={6} /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(doc => (
            <div key={doc.id}
              className="card hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group"
              onClick={() => setActiveDoc(doc)}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-2xl">
                  {doc.icon || '📄'}
                </div>
                <span className={STATUS_COLORS[doc.status] || 'badge-blue'}>Faol</span>
              </div>
              <h3 className="font-fredoka text-lg text-gray-800 mb-1 group-hover:text-primary transition-colors">
                {doc.title}
              </h3>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{doc.description || TYPE_LABELS[doc.doc_type]}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">{doc.created_at?.slice(0,10)}</span>
                <button className="text-xs btn-outline py-1.5 px-3"
                  onClick={e => { e.stopPropagation(); handleDownload(doc) }}>
                  ⬇ Yuklab olish
                </button>
              </div>
            </div>
          ))}

          {filtered.length === 0 && !loading && (
            <div className="col-span-3 text-center py-16 text-gray-400">
              <p className="text-4xl mb-3">📭</p>
              <p>Bu turdagi hujjatlar topilmadi</p>
            </div>
          )}
        </div>
      )}

      {activeDoc && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setActiveDoc(null)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl">{activeDoc.icon || '📄'}</span>
              <h3 className="font-fredoka text-2xl text-gray-700">{activeDoc.title}</h3>
            </div>
            <p className="text-gray-600 mb-4">{activeDoc.description || "Hujjat mavjud."}</p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-gray-50 rounded-2xl p-3">
                <p className="text-xs text-gray-400 mb-1">Turi</p>
                <p className="font-semibold text-sm">{TYPE_LABELS[activeDoc.doc_type] || '—'}</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-3">
                <p className="text-xs text-gray-400 mb-1">Sana</p>
                <p className="font-semibold text-sm">{activeDoc.created_at?.slice(0,10)}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => setActiveDoc(null)} className="flex-1 btn-outline">Yopish</button>
              <button className="flex-1 btn-primary" onClick={() => { handleDownload(activeDoc); setActiveDoc(null) }}>
                ⬇ Yuklab olish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
