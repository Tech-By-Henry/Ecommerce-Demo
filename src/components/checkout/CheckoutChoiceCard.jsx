function CheckoutChoiceCard({
  title,
  description,
  name,
  value,
  checked,
  onChange,
  icon: Icon,
}) {
  return (
    <label
      className={`block cursor-pointer rounded-[1.5rem] border p-4 transition ${
        checked
          ? 'border-brand-300 bg-brand-50 shadow-sm'
          : 'border-brand-100 bg-cream-50 hover:border-brand-200'
      }`}
    >
      <input
        checked={checked}
        className="sr-only"
        name={name}
        onChange={() => onChange(value)}
        type="radio"
        value={value}
      />
      <div className="flex items-start gap-3">
        {Icon ? (
          <span
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
              checked ? 'bg-white text-brand-600' : 'bg-white/80 text-cocoa-600'
            }`}
          >
            <Icon className="h-5 w-5" strokeWidth={2.1} />
          </span>
        ) : null}
        <div>
          <p className="font-semibold text-ink-900">{title}</p>
          <p className="mt-2 text-sm leading-6 text-ink-700">{description}</p>
        </div>
      </div>
    </label>
  )
}

export default CheckoutChoiceCard
