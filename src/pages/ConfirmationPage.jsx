
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchOrder } from '../services/paymentService'
import { useCart } from '../context/useCart'

export default function ConfirmationPage() {
  const { orderId } = useParams()
  const { clearCart } = useCart()

  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function verifyConfirmation() {
      try {
        const data = await fetchOrder(orderId)

        if (
          data.paymentStatus !== 'paid' ||
          data.orderStatus !== 'confirmed' ||
          !data.token
        ) {
          throw new Error(
            'This order has not been confirmed. Please complete payment first.',
          )
        }

        if (active) {
          setOrder(data)
          clearCart()
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to verify your order.')
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    verifyConfirmation()

    return () => {
      active = false
    }
  }, [orderId, clearCart])

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        Verifying your payment and order...
      </div>
    )
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Order not confirmed
        </h1>
        <p className="mt-3 text-gray-600">{error}</p>
        <Link
          to={`/payment/${orderId}`}
          className="mt-6 inline-block rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white"
        >
          Return to Payment
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="rounded-2xl border border-green-100 bg-white p-6 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-700">
          ✓
        </div>

        <p className="mt-5 text-sm font-semibold uppercase tracking-wide text-green-700">
          Payment Successful
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          Order Confirmed!
        </h1>

        <p className="mt-2 text-gray-600">
          Your payment has been verified. Your canteen order is confirmed.
        </p>

        <div className="mt-7 rounded-2xl bg-orange-50 p-6">
          <p className="text-sm font-medium text-gray-600">
            Your Pickup Token
          </p>
          <p className="mt-2 text-4xl font-extrabold tracking-wider text-orange-600">
            {order.token}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Show this token at the canteen counter.
          </p>
        </div>

        <div className="mt-6 space-y-3 text-left">
          <div className="flex justify-between gap-4">
            <span className="text-gray-500">Student</span>
            <span className="font-medium">{order.studentName}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-gray-500">Order ID</span>
            <span className="font-medium">{order._id}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-gray-500">Pickup slot</span>
            <span className="font-medium">
              {order.pickupSlot?.label || order.pickupSlot?.window}
            </span>
          </div>
          <div className="flex justify-between gap-4 border-t border-orange-100 pt-3">
            <span className="font-semibold">Amount Paid</span>
            <span className="font-bold text-green-700">
              ₹{order.totalAmount}
            </span>
          </div>
        </div>

        <Link
          to="/menu"
          className="mt-8 inline-block w-full rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
        >
          Back to Menu
        </Link>
      </div>
    </div>
  )
}
