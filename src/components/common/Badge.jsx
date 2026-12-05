const VARIANT_CLASSES = {
  orange: 'bg-canteen-100 text-canteen-800 border-canteen-200',
  cream: 'bg-cream-100 text-espresso-800 border-cream-300',
  emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  solid: 'bg-canteen-600 text-white border-canteen-600',
}

export default function Badge({ children, variant = 'orange', className = '' }) {
  const style = VARIANT_CLASSES[variant] || VARIANT_CLASSES.orange
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-tight ${style} ${className}`}
    >
      {children}
    </span>
  )
}
