export function SkeletonLine({ className = "" }) {
  return (
    <div className={`animate-pulse bg-surface-200 rounded-lg ${className}`} />
  );
}

export function SkeletonCard() {
  return (
    <div className="glass-panel-solid rounded-2xl p-6">
      <div className="flex items-start justify-between">
        <div className="space-y-3 flex-1">
          <SkeletonLine className="h-4 w-24" />
          <SkeletonLine className="h-8 w-16" />
        </div>
        <SkeletonLine className="h-11 w-11 rounded-xl" />
      </div>
    </div>
  );
}

export function SkeletonTable({ rows = 5, cols = 4 }) {
  return (
    <div className="glass-panel-solid rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-surface-100">
        <SkeletonLine className="h-5 w-32" />
      </div>
      <div className="divide-y divide-surface-100">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="px-6 py-4 flex gap-6">
            {Array.from({ length: cols }).map((_, j) => (
              <SkeletonLine
                key={j}
                className="h-4 flex-1"
                style={{ maxWidth: j === 0 ? "80px" : undefined }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
