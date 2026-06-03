const COLORS = {
  primary:   { text: '#4BACC6', grad: 'linear-gradient(135deg, #4BACC6, #38bdf8)' },
  secondary: { text: '#F79646', grad: 'linear-gradient(135deg, #F79646, #fbbf24)' },
  accent:    { text: '#9BBB59', grad: 'linear-gradient(135deg, #9BBB59, #4ade80)' },
  purple:    { text: '#8064A2', grad: 'linear-gradient(135deg, #8064A2, #a78bfa)' },
  danger:    { text: '#C0504D', grad: 'linear-gradient(135deg, #C0504D, #f87171)' },
}

export default function StatsCard({ icon, value, label, color = 'primary', trend }) {
  const c = COLORS[color] || COLORS.primary
  return (
    <div className="card hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full -translate-y-4 translate-x-4"
        style={{ background: c.grad, opacity: 0.12 }} />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-1">{label}</p>
          <p className="font-fredoka text-4xl font-bold" style={{ color: c.text }}>
            {value}
          </p>
          {trend && <p className="text-xs text-gray-400 mt-1">{trend}</p>}
        </div>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg"
          style={{ background: c.grad }}>
          {icon}
        </div>
      </div>
    </div>
  )
}
