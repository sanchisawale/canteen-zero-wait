export default function CategoryFilter({
  categories,
  activeCategory,
  onSelectCategory,
  categoryCounts = {},
}) {
  return (
    <div
      className="flex items-center gap-2 overflow-x-auto pb-1"
      role="tablist"
      aria-label="Food categories"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category.id
        const count = categoryCounts[category.id] ?? 0

        return (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectCategory(category.id)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
              isActive
                ? 'border-canteen-600 bg-canteen-600 text-white shadow-warm-sm'
                : 'border-cream-200 bg-white text-espresso-700 hover:border-canteen-300 hover:bg-canteen-50'
            }`}
          >
            <span aria-hidden="true">{category.emoji}</span>
            <span>{category.label}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                isActive
                  ? 'bg-white/20 text-white'
                  : 'bg-cream-100 text-espresso-700'
              }`}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
