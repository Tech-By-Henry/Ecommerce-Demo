function CheckoutField({
  as = 'input',
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  error,
  optional = false,
  rows = 4,
  icon: Icon,
}) {
  const Component = as

  return (
    <label className="block space-y-2">
      <span className="flex items-center justify-between text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
        <span className="inline-flex items-center gap-2">
          {Icon ? <Icon className="h-4 w-4" strokeWidth={2.1} /> : null}
          {label}
        </span>
        {optional ? <span className="text-[11px] font-medium normal-case tracking-normal">Optional</span> : null}
      </span>
      <div className="relative">
        {Icon ? (
          <Icon
            className={`pointer-events-none absolute left-4 z-10 text-cocoa-400 ${
              as === 'textarea' ? 'top-4 h-4 w-4' : 'top-1/2 h-4 w-4 -translate-y-1/2'
            }`}
            strokeWidth={2.1}
          />
        ) : null}
        <Component
          className={`w-full rounded-[1.25rem] border bg-cream-50 py-3 pr-4 text-sm text-ink-900 placeholder:text-cocoa-400 ${
            Icon ? 'pl-11' : 'px-4'
          } ${error ? 'border-rose-300' : 'border-brand-100'}`}
          name={name}
          onChange={onChange}
          placeholder={placeholder}
          rows={as === 'textarea' ? rows : undefined}
          type={as === 'input' ? type : undefined}
          value={value}
        />
      </div>
      {error ? <p className="text-sm text-rose-600">{error}</p> : null}
    </label>
  )
}

export default CheckoutField
