export default function KPIBox({ title, beforeValue, afterValue, growth, accent = '#f97316' }) {
  return (
    <div className="glass flex flex-col rounded-xl p-3.5 sm:p-5 relative overflow-hidden group">
      {/* Background glow hint */}
      <div
        className="absolute -top-10 -right-10 w-24 h-24 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl"
        style={{ background: accent }}
      />

      <h4 className="text-[11px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider leading-snug mb-2.5 sm:mb-3">
        {title}
      </h4>

      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1.5 mb-2">
        <div className="text-2xl sm:text-3xl font-bold tabular-nums leading-none text-gray-900 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
          {afterValue}
        </div>
        <div className="shrink-0 whitespace-nowrap text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-md border border-green-200 bg-green-50 text-green-700">
          {growth}
        </div>
      </div>

      <div className="mt-auto pt-1 text-[11px] sm:text-xs text-gray-400 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
        <span className="whitespace-nowrap">Before: <span className="line-through decoration-gray-300">{beforeValue}</span></span>
        <span aria-hidden="true">→</span>
        <span className="whitespace-nowrap text-gray-600 font-medium">Now</span>
      </div>
    </div>
  )
}
