export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-cream-300 bg-cream-100/70 px-6 py-10 text-center">
      {Icon && (
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-canteen-100 text-canteen-600">
          <Icon className="h-6 w-6" />
        </div>
      )}
      <h3 className="text-base font-bold text-espresso-900">{title}</h3>
      {description && (
        <p className="mt-1 max-w-xs text-sm text-espresso-700">{description}</p>
      )}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-5 inline-flex items-center justify-center rounded-xl bg-canteen-600 px-4 py-2.5 text-sm font-semibold text-white shadow-warm-sm transition hover:bg-canteen-700"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
