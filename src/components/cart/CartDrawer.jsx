import { ArrowRight, Clock, ShoppingBag, Trash2, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/useCart'
import { formatCurrency } from '../../data/menuData'
import EmptyState from '../common/EmptyState'
import CartItemRow from './CartItemRow'

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    totalItems,
    subtotal,
    estimatedPrepMinutes,
  } = useCart()
  const navigate = useNavigate()

  if (!isCartOpen) return null

  const handleCheckout = () => {
    closeCart()
    navigate('/checkout')
  }

  const handleBrowseMenu = () => {
    closeCart()
    navigate('/menu')
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close cart"
        onClick={closeCart}
        className="fixed inset-0 bg-espresso-900/40 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-cream-50 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-cream-200 bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-canteen-100 text-canteen-700">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-espresso-900">
                Your Tray ({totalItems})
              </h2>
              <p className="text-xs text-espresso-500">
                Saved automatically for quick checkout
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close cart drawer"
            onClick={closeCart}
            className="rounded-xl p-2 text-espresso-500 transition hover:bg-cream-100 hover:text-espresso-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <EmptyState
              icon={ShoppingBag}
              title="Your canteen tray is empty"
              description="Add snacks, meals, or chilled drinks to reserve your zero-wait pickup slot."
              actionLabel="Browse Food Menu"
              onAction={handleBrowseMenu}
            />
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              ))}

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-espresso-500 transition hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Clear tray
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="border-t border-cream-200 bg-white p-5">
            <div className="mb-3 flex items-center justify-between rounded-xl bg-cream-100 px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-espresso-700">
                <Clock className="h-3.5 w-3.5 text-canteen-600" />
                Est. kitchen prep time
              </span>
              <span className="font-bold text-espresso-900">
                ~{estimatedPrepMinutes} mins
              </span>
            </div>

            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-medium text-espresso-700">
                Tray Subtotal
              </span>
              <span className="text-xl font-extrabold text-espresso-900">
                {formatCurrency(subtotal)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-canteen-600 px-5 py-3.5 text-sm font-bold text-white shadow-warm-sm transition hover:bg-canteen-700"
            >
              Proceed to Pickup &amp; Demo Pay
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}
