import { Clock, Flame, QrCode, RotateCcw, SearchX, ShoppingBag, Sparkles } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Badge from '../components/common/Badge'
import EmptyState from '../components/common/EmptyState'
import CategoryFilter from '../components/menu/CategoryFilter'
import FoodCard from '../components/menu/FoodCard'
import SearchBar from '../components/menu/SearchBar'
import { useCart } from '../context/useCart'
import { formatCurrency, MENU_CATEGORIES } from '../data/menuData'
import { fetchMenuItems } from '../services/menuService'
import { CANTEEN_STATUS } from '../data/pickupSlots'

const VALID_CATEGORY_IDS = new Set(MENU_CATEGORIES.map((cat) => cat.id))

function matchesSearch(item, normalizedQuery) {
  if (!normalizedQuery) return true

  if (item.name.toLowerCase().includes(normalizedQuery)) return true
  if (item.description.toLowerCase().includes(normalizedQuery)) return true
  if (item.ingredients?.some((ing) => ing.toLowerCase().includes(normalizedQuery))) {
    return true
  }
  if (item.tags?.some((tag) => tag.toLowerCase().includes(normalizedQuery))) {
    return true
  }
  return false
}

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { totalItems, subtotal, estimatedPrepMinutes, openCart, qrContext } =
    useCart()

  const [query, setQuery] = useState('')
  const [vegOnly, setVegOnly] = useState(false)
  const [underTenOnly, setUnderTenOnly] = useState(false)
  
  const [menuItems, setMenuItems] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [menuError, setMenuError] = useState('')


useEffect(() => {
  let isMounted = true

  const loadMenu = async () => {
    try {
      const items = await fetchMenuItems()

      if (isMounted) {
        setMenuItems(items)
      }
    } catch (error) {
      if (isMounted) {
        setMenuError(error.message)
      }
    } finally {
      if (isMounted) {
        setIsLoading(false)
      }
    }
  }

  loadMenu()

  return () => {
    isMounted = false
  }
}, [])


  const paramCategory = searchParams.get('category') || 'all'
  const activeCategory = VALID_CATEGORY_IDS.has(paramCategory)
    ? paramCategory
    : 'all'

  const qrZone =
    searchParams.get('zone') ||
    (searchParams.get('entry') === 'qr' ? qrContext?.zone : null) ||
    qrContext?.zone

  const handleSelectCategory = (categoryId) => {
    const nextParams = new URLSearchParams(searchParams)
    if (categoryId === 'all') {
      nextParams.delete('category')
    } else {
      nextParams.set('category', categoryId)
    }
    setSearchParams(nextParams, { replace: true })
  }

  const clearSearch = () => {
    setQuery('')
  }

  const resetAllFilters = () => {
    setQuery('')
    setVegOnly(false)
    setUnderTenOnly(false)
    handleSelectCategory('all')
  }

  const trimmedQuery = query.trim()
  const normalizedQuery = trimmedQuery.toLowerCase()

  const itemsMatchingSearchAndToggles = useMemo(() => {
    return menuItems.filter((item) => {
      if (vegOnly && !item.isVeg) return false
      if (underTenOnly && item.prepTime >= 10) return false
      return matchesSearch(item, normalizedQuery)
    })
  }, [menuItems, vegOnly, underTenOnly, normalizedQuery])

  const categoryCounts = useMemo(() => {
    const counts = { all: itemsMatchingSearchAndToggles.length }
    for (const cat of MENU_CATEGORIES) {
      if (cat.id !== 'all') counts[cat.id] = 0
    }
    for (const item of itemsMatchingSearchAndToggles) {
      counts[item.category] = (counts[item.category] || 0) + 1
    }
    return counts
  }, [itemsMatchingSearchAndToggles])

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return itemsMatchingSearchAndToggles
    return itemsMatchingSearchAndToggles.filter(
      (item) => item.category === activeCategory,
    )
  }, [itemsMatchingSearchAndToggles, activeCategory])

  // Dynamically pick 4 real available dishes from menuData.js for empty-search suggestions
  const suggestedItems = useMemo(() => {
    const matchingToggles = menuItems.filter((item) => {
      if (vegOnly && !item.isVeg) return false
      if (underTenOnly && item.prepTime >= 10) return false
      return true
    })

    const prioritized = [
      ...matchingToggles.filter((item) => item.isPopular),
      ...matchingToggles.filter((item) => !item.isPopular),
      ...menuItems.filter((item) => !matchingToggles.includes(item)),
    ]

    return prioritized.slice(0, 4)
  }, [menuItems, vegOnly, underTenOnly])

  const hasNonSearchFilters =
    vegOnly || underTenOnly || activeCategory !== 'all'
  const hasActiveFilters = Boolean(normalizedQuery) || hasNonSearchFilters

  return (
    <div className="pb-24">
      {/* Menu Header Banner */}
      <section className="border-b border-cream-200 bg-gradient-to-br from-cream-100 via-cream-50 to-canteen-50">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="emerald">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Kitchen Live · {CANTEEN_STATUS.canteenName}
                </Badge>
                <Badge variant="orange">
                  <Clock className="h-3 w-3" />
                  Avg Wait ~{CANTEEN_STATUS.currentAvgWaitMinutes} mins
                </Badge>
              </div>

              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-espresso-900 sm:text-4xl">
                Campus Food Menu
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-espresso-700 sm:text-base">
                Freshly cooked meals, snacks, and chilled drinks. Add dishes to
                your tray and pick them up queue-free at the Express Counter.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start rounded-2xl border border-cream-200 bg-white px-4 py-2.5 text-xs font-semibold text-espresso-700 shadow-warm-sm md:self-auto">
              <Sparkles className="h-4 w-4 text-canteen-600" />
              <span>{menuItems.length} fresh dishes available today</span>
            </div>
          </div>

          {qrZone && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-sm text-emerald-950">
              <div className="flex items-center gap-2.5">
                <QrCode className="h-4 w-4 shrink-0 text-emerald-700" />
                <span>
                  <strong>QR Express Entry:</strong> Browsing menu from{' '}
                  <span className="font-semibold">{qrZone}</span>
                </span>
              </div>
              <span className="text-xs font-semibold text-emerald-800">
                Order &amp; skip the counter queue
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Search, Toggles & Category Toolbar */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <div className="space-y-4 rounded-3xl border border-cream-200 bg-cream-100/60 p-4 shadow-warm-sm sm:p-5">
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            vegOnly={vegOnly}
            onToggleVegOnly={() => setVegOnly((prev) => !prev)}
            underTenOnly={underTenOnly}
            onToggleUnderTenOnly={() => setUnderTenOnly((prev) => !prev)}
          />

          <CategoryFilter
            categories={MENU_CATEGORIES}
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
            categoryCounts={categoryCounts}
          />
        </div>

        {/* Results Meta & Reset Row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-espresso-700">
            Showing{' '}
            <span className="font-extrabold text-espresso-900">
              {filteredItems.length}
            </span>{' '}
            {filteredItems.length === 1 ? 'dish' : 'dishes'}
            {activeCategory !== 'all' && (
              <>
                {' '}
                in{' '}
                <span className="font-bold text-canteen-700">
                  {MENU_CATEGORIES.find((c) => c.id === activeCategory)?.label}
                </span>
              </>
            )}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 rounded-xl border border-cream-300 bg-white px-3 py-1.5 text-xs font-bold text-espresso-700 transition hover:border-canteen-300 hover:bg-canteen-50 hover:text-canteen-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset filters
            </button>
          )}
        </div>

        {/* Food Grid or Contextual Empty States */}
{isLoading ? (
  <div className="mt-8 py-12 text-center">
    <p className="text-lg font-bold text-espresso-800">
      Loading today's menu...
    </p>
    <p className="mt-2 text-sm text-espresso-600">
      Please wait while we fetch the menu.
    </p>
  </div>
) : menuError ? (
  <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
    <p className="font-bold text-red-800">
      Unable to load the menu.
    </p>
    <p className="mt-2 text-sm text-red-700">
      {menuError}
    </p>
    <p className="mt-2 text-sm text-red-700">
      Please check that the backend server is running.
    </p>
  </div>
) : filteredItems.length > 0 ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        ) : normalizedQuery ? (
          <div className="mt-6 space-y-8">
            <EmptyState
              icon={SearchX}
              title={`Sorry, '${trimmedQuery}' isn't available on today's menu.`}
              description="Try another search or explore the available items."
              actionLabel="Clear Search"
              onAction={clearSearch}
              secondaryActionLabel={
                hasNonSearchFilters ? 'Reset All Filters' : undefined
              }
              onSecondaryAction={
                hasNonSearchFilters ? resetAllFilters : undefined
              }
            />

            {/* Dynamic Suggestions from menuData.js */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="orange">
                    <Flame className="h-3 w-3" />
                    Available Today
                  </Badge>
                  <h2 className="text-lg font-extrabold text-espresso-900 sm:text-xl">
                    Explore popular items you can order now
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-bold text-canteen-700 hover:underline"
                >
                  View full menu →
                </button>
              </div>

              <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {suggestedItems.map((item) => (
                  <FoodCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6">
            <EmptyState
              icon={SearchX}
              title="No items match your selected filters."
              description="Try adjusting Veg Only, Under 10 Minutes, or switch back to All categories."
              actionLabel="Reset Filters"
              onAction={resetAllFilters}
            />
          </div>
        )}
      </section>

      {/* Sticky Bottom Tray Summary Bar */}
      {totalItems > 0 && (
        <div className="fixed inset-x-0 bottom-4 z-30 mx-auto max-w-xl px-4">
          <div className="flex items-center justify-between gap-4 rounded-2xl border border-canteen-300 bg-espresso-900 px-4 py-3 text-white shadow-warm-lg">
            <div className="min-w-0">
              <p className="text-sm font-extrabold">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} ·{' '}
                <span className="text-canteen-400">
                  {formatCurrency(subtotal)}
                </span>
              </p>
              <p className="truncate text-xs text-cream-200">
                Est. prep ~{estimatedPrepMinutes} mins · Ready for Express
                Pickup
              </p>
            </div>

            <button
              type="button"
              onClick={openCart}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-canteen-500 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-canteen-600"
            >
              <ShoppingBag className="h-4 w-4" />
              View Tray
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
