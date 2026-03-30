function AdminStatCard({ label, value, helper, icon: Icon, tone = 'brand' }) {
  const tones = {
    brand: 'bg-brand-100 text-brand-700',
    cocoa: 'bg-cocoa-100 text-cocoa-700',
    olive: 'bg-olive-100 text-olive-700',
  }

  return (
    <article className="h-full rounded-[1.75rem] border border-white/70 bg-white/88 p-5 shadow-[0_18px_48px_-38px_rgba(42,29,21,0.18)]">
      <div className="flex h-full items-start justify-between gap-4">
        <div>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-cocoa-500">
            {label}
          </p>
          <p className="mt-4 font-display text-[2.4rem] leading-none text-ink-900">
            {value}
          </p>
          {helper ? <p className="mt-3 max-w-[18rem] text-[0.94rem] leading-6 text-ink-700">{helper}</p> : null}
        </div>
        {Icon ? (
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${tones[tone]}`}
          >
            <Icon className="h-5.5 w-5.5" strokeWidth={2.1} />
          </span>
        ) : null}
      </div>
    </article>
  )
}

export default AdminStatCard
