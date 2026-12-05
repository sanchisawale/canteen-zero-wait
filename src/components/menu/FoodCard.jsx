import { Clock, Flame, Minus, Plus, Star } from 'lucide-react'
import { useState } from 'react'
import { useCart } from '../../context/useCart'
import { formatCurrency } from '../../data/menuData'
import Badge from '../common/Badge'
import VegIndicator from '../common/VegIndicator'

export default function FoodCard({ item }) {
  const { addItem, updateQuantity, getItemQuantity } = useCart()
  const [imgFailed, setImgFailed] = useState(false)
  const quantity = getItemQuantity(item.id)

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-cream-200 bg-white shadow-warm-sm transition duration-200 hover:-translate-y-0.5 hover:border-canteen-200 hover:shadow-warm-md">
      {/* Food Image Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-100">
        {!imgFailed ? (
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-cream-100 to-canteen-100 text-canteen-700">
            <span className="text-3xl">🍽️</span>
            <span className="mt-1 text-xs font-semibold">{item.name}</span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          {item.isPopular ? (
            <Badge variant="solid" className="shadow-sm">
              <Flame className="h-3 w-3" />
              Popular
            </Badge>
          ) : (
            <span />
          )}
          <span className="inline-flex items-center gap-1 rounded-full bg-cream-50/95 px-2.5 py-0.5 text-xs font-semibold text-espresso-900 shadow-sm backdrop-blur-sm">
            <Clock className="h-3 w-3 text-canteen-600" />
            {item.prepTime} min
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <VegIndicator isVeg={item.isVeg} />
            <h3 className="text-base font-bold leading-snug text-espresso-900">
              {item.name}
            </h3>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-cream-100 px-1.5 py-0.5 text-xs font-semibold text-espresso-800">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            {item.rating}
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-espresso-700">
          {item.description}
        </p>

        <p className="mt-2 text-[11px] font-medium text-espresso-500">
          {item.counter}
        </p>

        {/* Price & Action Row */}
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-cream-100 pt-3.5">
          <div>
            <span className="text-lg font-extrabold text-espresso-900">
              {formatCurrency(item.price)}
            </span>
          </div>

          {quantity === 0 ? (
            <button
              type="button"
              onClick={() => addItem(item)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-canteen-600 px-3.5 py-2 text-xs font-bold text-white shadow-warm-sm transition hover:bg-canteen-700 active:scale-[0.98]"
            >
              <Plus className="h-3.5 w-3.5" />
              Add to Cart
            </button>
          ) : (
            <div className="inline-flex items-center rounded-xl border border-canteen-200 bg-canteen-50 p-0.5">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.name}`}
                onClick={() => updateQuantity(item.id, quantity - 1)}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-canteen-700 transition hover:bg-canteen-100"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-7 text-center text-xs font-bold text-espresso-900">
                {quantity}
              </span>
              <button
                type="button"
                aria-label={`Increase quantity of ${item.name}`}
                onClick={() => updateQuantity(item.id, quantity + 1)}
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-canteen-600 text-white transition hover:bg-canteen-700"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
