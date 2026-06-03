import { useState } from 'react'
import toast from 'react-hot-toast'
import { useApi } from '../hooks/useApi'
import { SkeletonGrid } from '../components/Skeleton'

const GRAD_MAP = [
  'linear-gradient(135deg,#8064A2,#a78bfa)',
  'linear-gradient(135deg,#4BACC6,#38bdf8)',
  'linear-gradient(135deg,#F79646,#fbbf24)',
  'linear-gradient(135deg,#9BBB59,#4ade80)',
  'linear-gradient(135deg,#ec4899,#f43f5e)',
  'linear-gradient(135deg,#10b981,#14b8a6)',
]

const TYPE_LABELS = { ertak:'Ertak', multfilm:'Multfilm', dars:'Videodars', qoshiq:"Qo'shiq" }
const TYPES = [
  { v:'barchasi', l:'Barchasi',    icon:'🎬' },
  { v:'ertak',    l:'Ertaklar',    icon:'🎭' },
  { v:'multfilm', l:'Multfilmlar', icon:'🎞️' },
  { v:'dars',     l:'Videodarslar',icon:'📚' },
  { v:'qoshiq',   l:"Qo'shiqlar", icon:'🎵' },
]

const FALLBACK = [
  { id:1, icon:'🎭', title:'Zumrad va Qimmat',         content_type:'ertak',    description:'O\'zbek xalq ertagi' },
  { id:2, icon:'🌈', title:'Ingliz tili: Ranglar',     content_type:'dars',     description:'Ranglarni inglizcha o\'rganamiz' },
  { id:3, icon:'🔢', title:"Raqamlarni o'rganamiz",    content_type:'dars',     description:'1 dan 20 gacha sanash' },
  { id:4, icon:'🦁', title:'Hayvonlarni taniylik',     content_type:'dars',     description:'Hayvonlar dunyosi' },
  { id:5, icon:'🎵', title:"ABC Qo'shig'i",            content_type:'qoshiq',   description:'Harflarni qo\'shiq bilan o\'rganamiz' },
  { id:6, icon:'🚂', title:"Lochinbek va Do'stlar",    content_type:'multfilm', description:'Qiziqarli multfilm' },
]

export default function Media() {
  const { data, loading } = useApi('/activities/media/')
  const items = (data && data.length > 0) ? data : FALLBACK

  const [filter, setFilter]   = useState('barchasi')
  const [playing, setPlaying] = useState(null)

  const filtered = filter === 'barchasi' ? items : items.filter(m => m.content_type === filter)

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="rounded-3xl p-6 text-white shadow-xl relative overflow-hidden"
        style={{ background:'linear-gradient(135deg,#8064A2 0%,#4BACC6 100%)' }}>
        <div className="absolute right-4 top-4 opacity-15 text-[100px] select-none">🌟</div>
        <h2 className="font-fredoka text-2xl font-bold mb-1">Ertaklar Olami</h2>
        <p className="text-white/80">Bolalar uchun ertaklar, multfilmlar va o'quv videolari</p>
        <div className="flex gap-3 mt-4">
          <span className="bg-white/20 text-sm px-3 py-1 rounded-full">{items.length} ta video</span>
          <span className="bg-white/20 text-sm px-3 py-1 rounded-full">Bepul kirish</span>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {TYPES.map(({ v, l, icon }) => (
          <button key={v} onClick={() => setFilter(v)}
            className={`flex items-center gap-2 px-4 py-2 rounded-2xl font-medium text-sm whitespace-nowrap transition-all ${
              filter === v ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-500 hover:bg-primary/10'
            }`}>
            <span>{icon}</span> {l}
          </button>
        ))}
      </div>

      {loading ? <SkeletonGrid count={6} hasImage /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item, i) => (
            <div key={item.id}
              className="card overflow-hidden p-0 hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group"
              onClick={() => setPlaying(item)}>
              <div className="h-40 flex items-center justify-center relative overflow-hidden"
                style={{ background: GRAD_MAP[i % GRAD_MAP.length] }}>
                <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                  {item.icon || '🎬'}
                </span>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity scale-75 group-hover:scale-100">
                    <span className="text-xl ml-0.5">▶</span>
                  </div>
                </div>
                <div className="absolute top-2 left-2 bg-white/30 text-white text-xs px-2 py-0.5 rounded-full font-medium">
                  {TYPE_LABELS[item.content_type] || item.content_type}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-fredoka text-lg text-gray-800 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                {item.description && <p className="text-xs text-gray-400 mt-1 line-clamp-1">{item.description}</p>}
              </div>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="col-span-3 text-center py-16 text-gray-400">
              <p className="text-4xl mb-3">📭</p>
              <p>Bu turdagi video topilmadi</p>
            </div>
          )}
        </div>
      )}

      {playing && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setPlaying(null)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="h-52 flex items-center justify-center relative"
              style={{ background: GRAD_MAP[items.indexOf(playing) % GRAD_MAP.length] }}>
              <span className="text-8xl">{playing.icon || '🎬'}</span>
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-xl">
                  <span className="text-2xl ml-1">▶</span>
                </div>
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-fredoka text-2xl text-gray-800 mb-2">{playing.title}</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="badge-blue">{TYPE_LABELS[playing.content_type] || playing.content_type}</span>
              </div>
              {playing.description && <p className="text-gray-500 text-sm mb-4">{playing.description}</p>}
              <div className="flex gap-3">
                <button onClick={() => setPlaying(null)} className="flex-1 btn-outline">Yopish</button>
                <button className="flex-1 btn-primary" onClick={() => {
                  toast.success('Video ishga tushirilmoqda...')
                  setPlaying(null)
                }}>▶ Ko'rish</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
