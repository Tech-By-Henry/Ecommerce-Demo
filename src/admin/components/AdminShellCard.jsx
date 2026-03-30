import { cn } from '../../utils/cn'

function AdminShellCard({ title, description, action, children, className }) {
  return (
    <section
      className={cn(
        'rounded-[2rem] border border-white/70 bg-white/92 p-5 shadow-[0_20px_56px_-40px_rgba(42,29,21,0.18)] sm:p-6',
        className,
      )}
    >
      {title || description || action ? (
        <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            {title ? <h2 className="font-display text-[1.7rem] text-ink-900">{title}</h2> : null}
            {description ? (
              <p className="mt-2 max-w-3xl text-[0.96rem] leading-7 text-ink-700">
                {description}
              </p>
            ) : null}
          </div>
          {action ? <div className="shrink-0 lg:pl-4">{action}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  )
}

export default AdminShellCard
