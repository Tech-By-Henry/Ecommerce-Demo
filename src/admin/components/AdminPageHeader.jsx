function AdminPageHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        {eyebrow ? (
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-brand-600">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-2 font-display text-[2.45rem] leading-[0.98] text-ink-900 sm:text-[3rem]">
          {title}
        </h1>
        {description ? (
          <p className="mt-3 max-w-3xl text-[1rem] leading-8 text-ink-700">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

export default AdminPageHeader
