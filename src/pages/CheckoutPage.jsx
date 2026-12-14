import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  Receipt,
  ShoppingBag,
  Trash2,
  UserCheck,
} from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CartItemRow from '../components/cart/CartItemRow'
import Badge from '../components/common/Badge'
import EmptyState from '../components/common/EmptyState'
import { useCart } from '../context/useCart'
import { formatCurrency } from '../data/menuData'
import { CANTEEN_STATUS, PICKUP_SLOTS } from '../data/pickupSlots'
import { createOrder } from '../services/orderService'

const PLATFORM_FEE = 0

const CROWD_BADGE_VARIANT = {
  Fast: 'emerald',
  Moderate: 'amber',
  Busy: 'orange',
}

function validateCheckout({ items, studentName, studentId, selectedSlotId }) {
  const errors = {}

  if (!items || items.length === 0) {
    errors.cart = 'Your tray is empty. Add at least one dish before continuing.'
  }

  const trimmedName = studentName.trim()
  if (!trimmedName) {
    errors.studentName = 'Student name is required.'
  } else if (trimmedName.length < 2) {
    errors.studentName = 'Please enter at least 2 characters for your name.'
  }

  const trimmedId = studentId.trim()
  if (!trimmedId) {
    errors.studentId = 'College or student ID is required.'
  } else if (trimmedId.length < 3) {
    errors.studentId =
      'Please enter a valid college/student ID (at least 3 characters).'
  } else if (!/^[a-zA-Z0-9/_-]+$/.test(trimmedId)) {
    errors.studentId =
      'Use only letters, numbers, hyphens (-), slashes (/), or underscores (_).'
  }

  if (!selectedSlotId) {
    errors.pickupSlot = 'Please select a pickup time slot.'
  }

  return errors
}

export default function CheckoutPage() {
  const navigate = useNavigate()
  const {
    items,
    totalItems,
    subtotal,
    estimatedPrepMinutes,
    updateQuantity,
    removeItem,
    clearCart,
    qrContext,
  } = useCart()

  const [studentName, setStudentName] = useState('')
  const [studentId, setStudentId] = useState('')
  const [selectedSlotId, setSelectedSlotId] = useState('')
  const [errors, setErrors] = useState({})
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const charges = PLATFORM_FEE
  const finalTotal = subtotal + charges
  const selectedSlot = PICKUP_SLOTS.find((slot) => slot.id === selectedSlotId)

  const clearFieldError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev
      const next = { ...prev }
      delete next[field]
      return next
    })
  }

  
const handleSubmit = async (event) => {
  event.preventDefault()

  if (isSubmitting) return

  setHasAttemptedSubmit(true)
  setSubmitError('')

  const validationErrors = validateCheckout({
    items,
    studentName,
    studentId,
    selectedSlotId,
  })

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors)
    return
  }

  setErrors({})
  setIsSubmitting(true)

  try {
    const createdOrder = await createOrder({
      studentName: studentName.trim(),
      studentId: studentId.trim(),
      items: items.map((item) => ({
        id: item.id,
        quantity: item.quantity,
      })),
      pickupSlotId: selectedSlotId,
      qrZone: qrContext?.zone || null,
    })

    navigate(`/payment/${createdOrder._id}`, {
      state: {
        checkoutPreview: {
          studentName: createdOrder.studentName,
          studentId: createdOrder.studentId,
          pickupSlot: createdOrder.pickupSlot,
          itemCount: createdOrder.items.reduce(
            (total, item) => total + item.quantity,
            0,
          ),
          subtotal: createdOrder.subtotal,
          charges: createdOrder.charges,
          finalTotal: createdOrder.totalAmount,
          orderId: createdOrder._id,
          paymentStatus: createdOrder.paymentStatus,
          orderStatus: createdOrder.orderStatus,
        },
      },
    })
  } catch (error) {
    setSubmitError(error.message || 'Unable to create your order. Please try again.')
  } finally {
    setIsSubmitting(false)
  }
}
  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <EmptyState
          icon={ShoppingBag}
          title="Your canteen tray is empty"
          description="Add freshly cooked meals, snacks, or beverages from the menu before checking out."
          actionLabel="Browse Food Menu"
          onAction={() => navigate('/menu')}
        />
      </div>
    )
  }

  const errorCount = Object.keys(errors).length

  return (
    <div className="pb-16">
      {/* Header Banner */}
      <section className="border-b border-cream-200 bg-gradient-to-br from-cream-100 via-cream-50 to-canteen-50">
        <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 sm:py-9">
          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-canteen-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Food Menu
          </Link>

          <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="orange">Stage 3 · Checkout</Badge>
                <Badge variant="cream">
                  {CANTEEN_STATUS.canteenName}
                </Badge>
              </div>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-espresso-900 sm:text-4xl">
                Review Tray &amp; Pickup Slot
              </h1>
              <p className="mt-1 text-sm text-espresso-700 sm:text-base">
                Confirm your items, enter your student details, and pick a
                collection window before payment.
              </p>
            </div>

            {qrContext?.zone && (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-900">
                QR Entry Zone: <strong>{qrContext.zone}</strong>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Checkout Layout */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto mt-8 grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-start"
      >
        {/* Left Column: Order Summary, Student Details, Pickup Slots */}
        <div className="space-y-6 lg:col-span-7">
          {hasAttemptedSubmit && errorCount > 0 && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3.5 text-sm text-rose-900"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <div>
                <p className="font-bold">
                  Please fix {errorCount}{' '}
                  {errorCount === 1 ? 'issue' : 'issues'} below before
                  continuing to payment:
                </p>
                <ul className="mt-1 list-disc pl-4 text-xs text-rose-800">
                  {Object.values(errors).map((message) => (
                    <li key={message}>{message}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* 1. Order Summary */}
          <section
            aria-labelledby="checkout-order-summary"
            className="rounded-3xl border border-cream-200 bg-white p-5 shadow-warm-sm sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-4">
              <div>
                <h2
                  id="checkout-order-summary"
                  className="text-lg font-extrabold text-espresso-900"
                >
                  1. Order Summary ({totalItems}{' '}
                  {totalItems === 1 ? 'item' : 'items'})
                </h2>
                <p className="text-xs text-espresso-500">
                  Adjust quantities or remove items—totals update immediately.
                </p>
              </div>

              <button
                type="button"
                onClick={clearCart}
                className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-espresso-500 transition hover:bg-rose-50 hover:text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear all
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </div>
          </section>

          {/* 2. Student Details */}
          <section
            aria-labelledby="checkout-student-details"
            className="rounded-3xl border border-cream-200 bg-white p-5 shadow-warm-sm sm:p-6"
          >
            <div className="flex items-center gap-2.5 border-b border-cream-100 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-canteen-100 text-canteen-700">
                <UserCheck className="h-4 w-4" />
              </div>
              <div>
                <h2
                  id="checkout-student-details"
                  className="text-lg font-extrabold text-espresso-900"
                >
                  2. Student Details
                </h2>
                <p className="text-xs text-espresso-500">
                  Used to verify your tray at the Express Pickup counter.
                </p>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="studentName"
                  className="block text-xs font-bold uppercase tracking-wide text-espresso-700"
                >
                  Student Name <span className="text-rose-600">*</span>
                </label>
                <input
                  id="studentName"
                  name="studentName"
                  type="text"
                  autoComplete="name"
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value)
                    clearFieldError('studentName')
                  }}
                  placeholder="e.g., Aarav Sharma"
                  aria-invalid={Boolean(errors.studentName)}
                  aria-describedby={
                    errors.studentName ? 'studentName-error' : undefined
                  }
                  className={`mt-1.5 w-full rounded-xl border bg-cream-50 px-3.5 py-2.5 text-sm text-espresso-900 placeholder:text-espresso-500 focus:outline-none focus:ring-2 ${
                    errors.studentName
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                      : 'border-cream-300 focus:border-canteen-500 focus:ring-canteen-200'
                  }`}
                />
                {errors.studentName && (
                  <p
                    id="studentName-error"
                    className="mt-1.5 text-xs font-semibold text-rose-600"
                  >
                    {errors.studentName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="studentId"
                  className="block text-xs font-bold uppercase tracking-wide text-espresso-700"
                >
                  College / Student ID <span className="text-rose-600">*</span>
                </label>
                <input
                  id="studentId"
                  name="studentId"
                  type="text"
                  value={studentId}
                  onChange={(e) => {
                    setStudentId(e.target.value)
                    clearFieldError('studentId')
                  }}
                  placeholder="e.g., STU-2026-042"
                  aria-invalid={Boolean(errors.studentId)}
                  aria-describedby={
                    errors.studentId ? 'studentId-error' : undefined
                  }
                  className={`mt-1.5 w-full rounded-xl border bg-cream-50 px-3.5 py-2.5 text-sm text-espresso-900 placeholder:text-espresso-500 focus:outline-none focus:ring-2 ${
                    errors.studentId
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-200'
                      : 'border-cream-300 focus:border-canteen-500 focus:ring-canteen-200'
                  }`}
                />
                {errors.studentId && (
                  <p
                    id="studentId-error"
                    className="mt-1.5 text-xs font-semibold text-rose-600"
                  >
                    {errors.studentId}
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* 3. Pickup Slot Selection */}
          <section
            aria-labelledby="checkout-pickup-slots"
            className="rounded-3xl border border-cream-200 bg-white p-5 shadow-warm-sm sm:p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-cream-100 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-canteen-100 text-canteen-700">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <h2
                    id="checkout-pickup-slots"
                    className="text-lg font-extrabold text-espresso-900"
                  >
                    3. Pickup Slot Selection
                  </h2>
                  <p className="text-xs text-espresso-500">
                    Choose one collection window for your order.
                  </p>
                </div>
              </div>

              <Badge variant="cream">Sample slot availability</Badge>
            </div>

            <div className="mt-3 flex items-center gap-2 rounded-xl bg-cream-100/80 px-3.5 py-2 text-xs text-espresso-700">
              <Info className="h-3.5 w-3.5 shrink-0 text-canteen-600" />
              <span>
                Slot crowd levels and spot counts below are sample placeholder
                data for this frontend stage.
              </span>
            </div>

            <div
              role="radiogroup"
              aria-labelledby="checkout-pickup-slots"
              className="mt-4 grid gap-3 sm:grid-cols-2"
            >
              {PICKUP_SLOTS.map((slot) => {
                const isSelected = selectedSlotId === slot.id
                const crowdVariant =
                  CROWD_BADGE_VARIANT[slot.crowdLevel] || 'cream'

                return (
                  <label
                    key={slot.id}
                    className={`flex cursor-pointer flex-col justify-between gap-2 rounded-2xl border p-4 transition ${
                      isSelected
                        ? 'border-canteen-600 bg-canteen-50/70 ring-2 ring-canteen-200'
                        : 'border-cream-200 bg-cream-50/50 hover:border-canteen-300 hover:bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="pickupSlot"
                      value={slot.id}
                      checked={isSelected}
                      onChange={() => {
                        setSelectedSlotId(slot.id)
                        clearFieldError('pickupSlot')
                      }}
                      className="sr-only"
                    />

                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-extrabold text-espresso-900">
                          {slot.label}
                        </p>
                        <p className="text-xs text-espresso-600">
                          {slot.window}
                        </p>
                      </div>
                      {isSelected && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-canteen-600" />
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <Badge variant={crowdVariant}>
                        Sample: {slot.crowdLevel}
                      </Badge>
                      <span className="text-[11px] font-semibold text-espresso-500">
                        ~{slot.spotsLeft} sample spots
                      </span>
                    </div>
                  </label>
                )
              })}
            </div>

            {errors.pickupSlot && (
              <p className="mt-3 text-xs font-semibold text-rose-600">
                {errors.pickupSlot}
              </p>
            )}
          </section>
        </div>

        {/* Right Column: 4. Bill Summary & 5. Continue to Payment */}
        <aside className="lg:sticky lg:top-24 lg:col-span-5">
          <div className="rounded-3xl border border-cream-200 bg-white p-5 shadow-warm-md sm:p-6">
            <div className="flex items-center gap-2.5 border-b border-cream-100 pb-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-canteen-100 text-canteen-700">
                <Receipt className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-espresso-900">
                  Bill Summary
                </h2>
                <p className="text-xs text-espresso-500">
                  No hidden charges · Transparent campus pricing
                </p>
              </div>
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between text-espresso-700">
                <dt>
                  Items Subtotal ({totalItems}{' '}
                  {totalItems === 1 ? 'item' : 'items'})
                </dt>
                <dd className="font-bold text-espresso-900">
                  {formatCurrency(subtotal)}
                </dd>
              </div>

              <div className="flex items-center justify-between text-espresso-700">
                <dt>Campus Platform &amp; Counter Fee</dt>
                <dd className="font-bold text-emerald-700">
                  {formatCurrency(charges)}
                </dd>
              </div>

              <div className="flex items-center justify-between text-espresso-700">
                <dt>Estimated Kitchen Prep</dt>
                <dd className="font-semibold text-espresso-900">
                  ~{estimatedPrepMinutes} mins
                </dd>
              </div>

              <div className="flex items-center justify-between text-espresso-700">
                <dt>Selected Pickup Slot</dt>
                <dd className="font-semibold text-canteen-700">
                  {selectedSlot ? selectedSlot.label : 'Not selected yet'}
                </dd>
              </div>

              <div className="flex items-center justify-between border-t border-cream-200 pt-3.5 text-base">
                <dt className="font-extrabold text-espresso-900">
                  Final Total
                </dt>
                <dd className="text-2xl font-extrabold text-canteen-700">
                  {formatCurrency(finalTotal)}
                </dd>
              </div>
            </dl>

            
{submitError && (
  <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
    {submitError}
  </div>
)}

<button
  type="submit"
  disabled={isSubmitting}
  className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-canteen-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-warm-sm transition hover:bg-canteen-700 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
>
  {isSubmitting ? 'Creating your order...' : 'Continue to Payment'}
  {!isSubmitting && <ArrowRight className="h-4 w-4" />}
</button>


            <p className="mt-3 text-center text-xs leading-relaxed text-espresso-500">
              Next step opens the Stage 4 payment placeholder. No payment is
              processed and no order token is created yet.
            </p>
          </div>
        </aside>
      </form>
    </div>
  )
}
