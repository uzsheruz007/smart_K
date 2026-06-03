import { useState } from 'react'
import toast from 'react-hot-toast'
import { useApi } from '../hooks/useApi'
import { SkeletonGrid } from '../components/Skeleton'

const GRAD_MAP = [
  'linear-gradient(135deg,#4BACC6,#38bdf8)',
  'linear-gradient(135deg,#F79646,#fbbf24)',
  'linear-gradient(135deg,#9BBB59,#4ade80)',
  'linear-gradient(135deg,#8064A2,#a78bfa)',
  'linear-gradient(135deg,#ec4899,#f43f5e)',
  'linear-gradient(135deg,#10b981,#14b8a6)',
]

const FALLBACK = [
  { id:1, icon:'🧮', name:'Mental Arifmetika',          description:'Aqliy arifmetika va tez hisoblash texnikasi.',          price:180000, teacher:'Sardor Sobirov', is_active:true },
  { id:2, icon:'🇬🇧', name:'Ingliz tili (Play & Learn)', description:"O'yin orqali ingliz tili.",                               price:220000, teacher:'Miss Dilnoza',  is_active:true },
  { id:3, icon:'🎨', name:"Badiiy san'at",               description:'Rasm chizish va ijodkorlik.',                             price:150000, teacher:'Aziz Rahimov',  is_active:true },
  { id:4, icon:'🤖', name:'Robototexnika',               description:'Lego va robot qurilishi.',                                price:250000, teacher:'Bekzod Ergashev',is_active:true },
]

export default function Courses() {
  const { data, loading } = useApi('/activities/courses/')
  const courses = (data && data.length > 0) ? data : FALLBACK

  const [registered, setRegistered] = useState([])
  const [selected, setSelected]     = useState(null)

  const handleRegister = (course) => {
    if (registered.includes(course.id)) {
      setRegistered(registered.filter(id => id !== course.id))
      toast(`"${course.name}" kursidan chiqildi`, { icon: 'ℹ️' })
    } else {
      setRegistered([...registered, course.id])
      toast.success(`"${course.name}" kursiga ro'yxatdan o'tildingiz!`)
    }
  }

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="rounded-3xl p-6 text-white shadow-xl relative overflow-hidden"
        style={{ background:'linear-gradient(135deg,#9BBB59 0%,#4BACC6 100%)' }}>
        <div className="absolute right-4 top-4 opacity-15 text-[100px] select-none">🚀</div>
        <h2 className="font-fredoka text-2xl font-bold mb-1">Pulli Rivojlantiruvchi Kurslar</h2>
        <p className="text-white/80">Bolangizning iqtidorini ochib bering</p>
        <div className="flex gap-3 mt-4">
          <span className="bg-white/20 text-sm px-3 py-1 rounded-full">{courses.length} ta kurs</span>
          <span className="bg-white/20 text-sm px-3 py-1 rounded-full">Professional o'qituvchilar</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card text-center py-4">
          <p className="font-fredoka text-3xl font-bold text-primary">{courses.length}</p>
          <p className="text-sm text-gray-500">Faol kurslar</p>
        </div>
        <div className="card text-center py-4">
          <p className="font-fredoka text-3xl font-bold text-secondary">{registered.length}</p>
          <p className="text-sm text-gray-500">Ro'yxatdan o'tdingiz</p>
        </div>
        <div className="card text-center py-4">
          <p className="font-fredoka text-3xl font-bold text-accent">95</p>
          <p className="text-sm text-gray-500">Jami o'quvchilar</p>
        </div>
      </div>

      {loading ? <SkeletonGrid count={4} /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {courses.map((course, i) => {
            const isReg  = registered.includes(course.id)
            const grad   = GRAD_MAP[i % GRAD_MAP.length]

            return (
              <div key={course.id}
                className="card hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group"
                onClick={() => setSelected(course)}>
                <div className="w-full h-28 rounded-2xl flex items-center justify-center mb-4 relative overflow-hidden"
                  style={{ background: grad }}>
                  <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                    {course.icon || '🎓'}
                  </span>
                </div>

                <h3 className="font-fredoka text-lg text-gray-800 mb-1 group-hover:text-primary transition-colors">
                  {course.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{course.description}</p>

                <div className="flex items-center justify-between text-sm mb-4">
                  <span className="text-gray-500">👨‍🏫 {course.teacher}</span>
                  <span className="font-bold text-gray-800">{Number(course.price).toLocaleString()} so'm</span>
                </div>

                <button onClick={e => { e.stopPropagation(); handleRegister(course) }}
                  className={`w-full py-2.5 rounded-2xl font-semibold text-sm transition-all ${
                    isReg ? 'bg-accent text-white' : 'btn-primary'
                  }`}>
                  {isReg ? "✅ Ro'yxatdan o'tildi" : "Ro'yxatga olish"}
                </button>
              </div>
            )
          })}
        </div>
      )}

      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden" onClick={e => e.stopPropagation()}>
            <div className="p-6 text-white text-center"
              style={{ background: GRAD_MAP[courses.indexOf(selected) % GRAD_MAP.length] }}>
              <span className="text-6xl">{selected.icon || '🎓'}</span>
              <h3 className="font-fredoka text-2xl mt-3">{selected.name}</h3>
            </div>
            <div className="p-6 space-y-4">
              <p className="text-gray-600">{selected.description}</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label:'Narx',       value:`${Number(selected.price).toLocaleString()} so'm/oy`, icon:'💰' },
                  { label:"O'qituvchi", value:selected.teacher,                                      icon:'👨‍🏫' },
                ].map((item,i) => (
                  <div key={i} className="bg-gray-50 rounded-2xl p-3">
                    <p className="text-gray-400 text-xs mb-1">{item.icon} {item.label}</p>
                    <p className="font-semibold text-gray-800 text-sm">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setSelected(null)} className="flex-1 btn-outline">Yopish</button>
                <button onClick={() => { handleRegister(selected); setSelected(null) }} className="flex-1 btn-primary">
                  Ro'yxatga olish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
