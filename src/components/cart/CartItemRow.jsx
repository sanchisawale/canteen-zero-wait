import { Minus, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { formatCurrency } from '../../data/menuData'
import VegIndicator from '../common/VegIndicator'

export default function CartItemRow({ item, onUpdateQuantity, onRemove }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-cream-200 bg-white p-3 shadow-warm-sm">
      {!imgFailed ? (
        <img
          src={item.image}
          alt={item.name}
          onError={() => setImgFailed(true)}
          className="h-14 w-14 shrink-0 rounded-xl bg-cream-100 object-cover"
        />
      ) : (
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-cream-100 text-xl">
          🍽️
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <VegIndicator isVeg={item.isVeg} />
          <h4 className="truncate text-sm font-bold text-espresso-900">
            {item.name}
          </h4>
        </div>
        <p className="mt-0.5 text-xs text-espresso-500">
          {formatCurrency(item.price)} each · {item.prepTime} min
        </p>

        <div className="mt-2 flex items-center justify-between">
          <div className="inline-flex items-center rounded-lg border border-cream-200 bg-cream-50 p-0.5">
            <button
              type="button"
              aria-label={`Decrease quantity of ${item.name}`}
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              className="flex h-6 w-6 items-center justify-center rounded-md text-espresso-700 hover:bg-cream-200"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="min-w-6 text-center text-xs font-bold text-espresso-900">
              {item.quantity}
            </span>
            <button
              type="button"
              aria-label={`Increase quantity of ${item.name}`}
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="flex h-6 w-6 items-center justify-center rounded-md text-canteen-700 hover:bg-canteen-100"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-espresso-900">
              {formatCurrency(item.price * item.quantity)}
            </span>
            <button
              type="button"
              aria-label={`Remove ${item.name}`}
              onClick={() => onRemove(item.id)}
              className="rounded-lg p-1 text-espresso-500 transition hover:bg-rose-50 hover:text-rose-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
