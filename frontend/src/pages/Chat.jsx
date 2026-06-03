import { useState, useRef, useEffect } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '../context/AuthContext'
import { useApi, useAction } from '../hooks/useApi'
import api from '../api/axios'
import { SkeletonContactList } from '../components/Skeleton'

const ALL_CONTACTS = {
  admin: [
    { id:1, name:'Aziz Aliyev',      role:'parent',  sub:'Umar A.',                unread:2 },
    { id:2, name:'Anvar Karimov',    role:'parent',  sub:'Anas K.',                unread:0 },
    { id:3, name:'Dilnoza Axmedova', role:'teacher', sub:'Yulduzcha tarbiyachi',   unread:1 },
    { id:4, name:'Aziza Karimova',   role:'teacher', sub:'Kamalak tarbiyachi',     unread:0 },
    { id:5, name:'Sardor Baxt.',     role:'parent',  sub:'Jasur B.',               unread:3 },
  ],
  teacher: [
    { id:1, name:'Aziz Aliyev',    role:'parent', sub:'Umar A.',    unread:2 },
    { id:2, name:'Anvar Karimov',  role:'parent', sub:'Anas K.',    unread:0 },
    { id:3, name:'Jasur Yusupov',  role:'parent', sub:'Kamola Y.',  unread:1 },
    { id:4, name:'Sardor Baxt.',   role:'parent', sub:'Jasur B.',   unread:3 },
  ],
  parent: [
    { id:3, name:'Dilnoza Axmedova', role:'teacher', sub:'Yulduzcha tarbiyachi', unread:1 },
    { id:0, name:'Smart Kids Admin', role:'admin',   sub:'Boshqaruv',            unread:0 },
  ],
}

const ROLE_AVATAR = {
  parent:  { bg:'linear-gradient(135deg,#F79646,#fbbf24)', icon:'👨' },
  teacher: { bg:'linear-gradient(135deg,#9BBB59,#4BACC6)', icon:'👩‍🏫' },
  admin:   { bg:'linear-gradient(135deg,#1F497D,#4BACC6)', icon:'👑' },
}

const AUTO_REPLIES = [
  "Tushunarli, rahmat!",
  "Yaxshi, ko'rib chiqaman.",
  "Ok, tushundim!",
  "Rahmat xabardor qilganingiz uchun.",
  "Ha, albatta.",
  "Bugun dars juda yaxshi o'tdi.",
]

export default function Chat() {
  const { user } = useAuth()
  const role     = user?.role || 'parent'
  const contacts = ALL_CONTACTS[role] || ALL_CONTACTS.parent

  const { data: serverMsgs, loading: msgsLoading } = useApi('/communication/messages/')
  const { run } = useAction()

  const [localMsgs, setLocalMsgs] = useState({})
  const [active, setActive]       = useState(contacts[0])
  const [text, setText]           = useState('')
  const [sending, setSending]     = useState(false)
  const bottomRef                 = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior:'smooth' })
  }, [localMsgs, active])

  const currentMsgs = localMsgs[active?.id] || []
  const totalUnread  = contacts.reduce((s, c) => s + (c.unread || 0), 0)

  const sendMessage = async () => {
    if (!text.trim() || sending) return
    const msgText = text.trim()
    setText('')
    setSending(true)

    const newMsg = {
      id: Date.now(),
      from: 'me',
      text: msgText,
      time: new Date().toLocaleTimeString('uz-UZ', { hour:'2-digit', minute:'2-digit' }),
    }
    setLocalMsgs(prev => ({ ...prev, [active.id]: [...(prev[active.id] || []), newMsg] }))

    try {
      if (active.id > 0) {
        await api.post('/communication/messages/', { receiver: active.id, text: msgText })
      }
    } catch {
      // offline mode — local only
    } finally {
      setSending(false)
    }

    setTimeout(() => {
      const reply = {
        id: Date.now() + 1,
        from: 'other',
        text: AUTO_REPLIES[Math.floor(Math.random() * AUTO_REPLIES.length)],
        time: new Date().toLocaleTimeString('uz-UZ', { hour:'2-digit', minute:'2-digit' }),
      }
      setLocalMsgs(prev => ({ ...prev, [active.id]: [...(prev[active.id] || []), reply] }))
    }, 1500)
  }

  return (
    <div className="h-[calc(100vh-180px)] flex gap-5 animate-fade-in">
      {/* Contacts */}
      <div className="w-72 flex-shrink-0 card p-0 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <h3 className="font-fredoka text-lg text-gray-700">💬 Muloqot</h3>
            {totalUnread > 0 && (
              <span className="bg-secondary text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
                {totalUnread}
              </span>
            )}
          </div>
          <div className={`mt-2 text-xs px-2 py-1 rounded-full inline-block font-medium ${
            role==='admin' ? 'bg-blue-100 text-blue-600' : role==='teacher' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
          }`}>
            {role==='admin' ? '👑 Barcha muloqotlar' : role==='teacher' ? '👩‍🏫 Guruh ota-onalari' : '👨 Mening tarbiyachim'}
          </div>
          <input className="input-field mt-3 py-2 text-sm" placeholder="🔍 Qidirish..." />
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-gray-50">
          {contacts.map(contact => {
            const av = ROLE_AVATAR[contact.role] || ROLE_AVATAR.parent
            return (
              <button key={contact.id} onClick={() => setActive(contact)}
                className={`w-full text-left p-4 hover:bg-blue-50/50 transition-colors ${
                  active?.id === contact.id ? 'bg-primary/5 border-l-4 border-primary' : ''
                }`}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-white font-bold"
                    style={{ background: av.bg }}>
                    {av.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <p className="font-semibold text-sm text-gray-800 truncate">{contact.name}</p>
                      {contact.unread > 0 && (
                        <span className="bg-secondary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold flex-shrink-0 ml-1">
                          {contact.unread}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-primary mt-0.5">{contact.sub}</p>
                    {currentMsgs.length > 0 && active?.id === contact.id && (
                      <p className="text-xs text-gray-400 truncate mt-0.5">{currentMsgs.at(-1)?.text}</p>
                    )}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 card p-0 overflow-hidden flex flex-col">
        {active && (() => {
          const av = ROLE_AVATAR[active.role] || ROLE_AVATAR.parent
          return (
            <div className="p-4 border-b border-gray-100 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
                style={{ background: av.bg }}>{av.icon}</div>
              <div>
                <p className="font-semibold text-gray-800">{active.name}</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400" />
                  <p className="text-xs text-green-500">Online</p>
                  <p className="text-xs text-gray-400">• {active.sub}</p>
                </div>
              </div>
            </div>
          )
        })()}

        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
          {currentMsgs.length === 0 ? (
            <div className="text-center text-gray-400 mt-10">
              <p className="text-5xl mb-3">💬</p>
              <p className="font-medium">Hali xabar yo'q</p>
              <p className="text-sm">Birinchi xabar yuboring!</p>
            </div>
          ) : currentMsgs.map(msg => (
            <div key={msg.id} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[70%] px-4 py-3 rounded-2xl shadow-sm ${
                msg.from === 'me' ? 'text-white rounded-br-sm' : 'bg-white text-gray-800 rounded-bl-sm border border-gray-100'
              }`} style={msg.from === 'me' ? { background:'linear-gradient(135deg,#4BACC6,#1F497D)' } : {}}>
                <p className="text-sm leading-relaxed">{msg.text}</p>
                <p className={`text-xs mt-1 ${msg.from === 'me' ? 'text-white/70 text-right' : 'text-gray-400'}`}>
                  {msg.time}
                </p>
              </div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <div className="p-4 border-t border-gray-100 flex gap-3">
          <input className="input-field flex-1" placeholder="Xabarni yozing..."
            value={text} onChange={e => setText(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()} />
          <button onClick={sendMessage} disabled={!text.trim() || sending}
            className="btn-primary px-5 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0">
            {sending ? '⏳' : '↗ Yuborish'}
          </button>
        </div>
      </div>
    </div>
  )
}
