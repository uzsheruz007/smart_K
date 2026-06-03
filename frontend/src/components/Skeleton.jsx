// Shimmer animatsiyasi uchun asosiy blok
function Shimmer({ className = '' }) {
  return (
    <div className={`animate-pulse bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 rounded-xl ${className}`} />
  )
}

// Bitta stat karta skeletoni
export function SkeletonStatCard() {
  return (
    <div className="card">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <Shimmer className="h-3 w-24 mb-3" />
          <Shimmer className="h-10 w-20 mb-2" />
          <Shimmer className="h-3 w-16" />
        </div>
        <Shimmer className="w-14 h-14 rounded-2xl" />
      </div>
    </div>
  )
}

// 4 ta stat karta
export function SkeletonStats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, i) => <SkeletonStatCard key={i} />)}
    </div>
  )
}

// Jadval qatori skeletoni
export function SkeletonTableRow({ cols = 5 }) {
  return (
    <tr>
      {[...Array(cols)].map((_, i) => (
        <td key={i} className="px-5 py-4">
          <Shimmer className={`h-4 ${i === 0 ? 'w-32' : i === cols - 1 ? 'w-16' : 'w-24'}`} />
        </td>
      ))}
    </tr>
  )
}

// To'liq jadval skeletoni
export function SkeletonTable({ rows = 5, cols = 5 }) {
  return (
    <div className="card overflow-hidden p-0">
      <div className="p-5 border-b border-gray-100">
        <Shimmer className="h-6 w-48" />
      </div>
      <table className="w-full">
        <tbody className="divide-y divide-gray-50">
          {[...Array(rows)].map((_, i) => <SkeletonTableRow key={i} cols={cols} />)}
        </tbody>
      </table>
    </div>
  )
}

// Karta skeletoni (kurslar, media uchun)
export function SkeletonCard({ hasImage = false }) {
  return (
    <div className="card">
      {hasImage && <Shimmer className="w-full h-36 mb-4" />}
      <div className="flex items-start gap-3 mb-3">
        <Shimmer className="w-12 h-12 rounded-2xl flex-shrink-0" />
        <div className="flex-1">
          <Shimmer className="h-5 w-3/4 mb-2" />
          <Shimmer className="h-3 w-1/2" />
        </div>
      </div>
      <Shimmer className="h-3 w-full mb-2" />
      <Shimmer className="h-3 w-5/6 mb-4" />
      <Shimmer className="h-10 w-full rounded-2xl" />
    </div>
  )
}

// Grid karta skeletoni (3 ustun)
export function SkeletonGrid({ count = 6, hasImage = false }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {[...Array(count)].map((_, i) => <SkeletonCard key={i} hasImage={hasImage} />)}
    </div>
  )
}

// Chat kontakt ro'yxati skeletoni
export function SkeletonContactList({ count = 4 }) {
  return (
    <div className="divide-y divide-gray-50">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="p-4 flex items-start gap-3">
          <Shimmer className="w-10 h-10 rounded-xl flex-shrink-0" />
          <div className="flex-1">
            <Shimmer className="h-4 w-32 mb-2" />
            <Shimmer className="h-3 w-24" />
          </div>
        </div>
      ))}
    </div>
  )
}

// Dashboard banner skeletoni
export function SkeletonBanner() {
  return (
    <div className="rounded-3xl p-6 bg-gray-200 animate-pulse h-36" />
  )
}

// Jadval qatorlari bilan chiqarish (attendance uchun)
export function SkeletonAttendanceRow({ count = 5 }) {
  return (
    <div className="space-y-3">
      {[...Array(count)].map((_, i) => (
        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
          <div className="flex items-center gap-3">
            <Shimmer className="w-11 h-11 rounded-xl" />
            <div>
              <Shimmer className="h-4 w-28 mb-1" />
              <Shimmer className="h-3 w-20" />
            </div>
          </div>
          <Shimmer className="w-20 h-8 rounded-full" />
        </div>
      ))}
    </div>
  )
}
