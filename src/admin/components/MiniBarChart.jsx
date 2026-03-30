function MiniBarChart({ items, valueFormatter = (value) => value }) {
  const maxValue = Math.max(...items.map((item) => item.value), 1)

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div className="space-y-2" key={item.label}>
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="font-medium text-ink-900">{item.label}</span>
            <span className="text-cocoa-600">{valueFormatter(item.value)}</span>
          </div>
          <div className="h-2.5 rounded-full bg-cocoa-100">
            <div
              className="h-full rounded-full bg-[linear-gradient(90deg,#f16b16,#402215)]"
              style={{ width: `${Math.max((item.value / maxValue) * 100, 6)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export default MiniBarChart
