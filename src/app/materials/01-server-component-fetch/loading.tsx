export default function Loading(){
  return (
    <div className="space-y-4">
      <div className="h-8 w-72 animate-pulse rounded bg-slate-200"/>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({length:6}, (_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-lg bg-slate-200" />
        ))}
      </div>
      <p className="text-sm text-slate-500">Memuat produk dari server...</p>
    </div>
  )
}
