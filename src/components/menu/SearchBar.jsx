import { Clock, Search, X } from 'lucide-react'
import VegIndicator from '../common/VegIndicator'

export default function SearchBar({
  query,
  onQueryChange,
  vegOnly,
  onToggleVegOnly,
  underTenOnly,
  onToggleUnderTenOnly,
}) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      {/* Search Input */}
      <div className="relative flex-1">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-500"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search dishes, ingredients (paneer, egg, coffee) or tags..."
          aria-label="Search food menu"
          className="w-full rounded-2xl border border-cream-300 bg-white py-3 pl-11 pr-10 text-sm text-espresso-900 placeholder:text-espresso-500 shadow-warm-sm transition focus:border-canteen-500 focus:outline-none focus:ring-2 focus:ring-canteen-200"
        />
        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Clear search query"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-espresso-500 transition hover:bg-cream-100 hover:text-espresso-900"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Quick Filter Toggles */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={onToggleVegOnly}
          aria-pressed={vegOnly}
          className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-bold transition ${
            vegOnly
              ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-warm-sm'
              : 'border-cream-300 bg-white text-espresso-700 hover:border-emerald-300 hover:bg-emerald-50/40'
          }`}
        >
          <VegIndicator isVeg />
          Veg Only
        </button>

        <button
          type="button"
          onClick={onToggleUnderTenOnly}
          aria-pressed={underTenOnly}
          className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-bold transition ${
            underTenOnly
              ? 'border-canteen-500 bg-canteen-100 text-canteen-800 shadow-warm-sm'
              : 'border-cream-300 bg-white text-espresso-700 hover:border-canteen-300 hover:bg-canteen-50'
          }`}
        >
          <Clock
            className={`h-3.5 w-3.5 ${
              underTenOnly ? 'text-canteen-700' : 'text-canteen-600'
            }`}
          />
          Under 10 Minutes
        </button>
      </div>
    </div>
  )
}
