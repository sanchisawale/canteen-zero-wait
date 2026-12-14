
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useRazorpay } from 'react-razorpay'
import {
  createRazorpayOrder,
  fetchOrder,
  recordPaymentFailure,
  verifyRazorpayPayment,
} from '../services/paymentService'

export default function PaymentPage() {
  const { orderId } = useParams()
  const navigate = useNavigate()
  const { Razorpay } = useRazorpay()

  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [paying, setPaying] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadOrder() {
      try {
        const data = await fetchOrder(orderId)
        if (active) setOrder(data)
      } catch (err) {
        if (active) setError(err.message || 'Unable to load your order.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadOrder()

    return () => {
      active = false
    }
  }, [orderId])

  async function handlePayment() {
    if (paying || !order) return

    setPaying(true)
    setError('')

    try {
      const paymentOrder = await createRazorpayOrder(orderId)

      const options = {
        key: paymentOrder.keyId,
        amount: paymentOrder.amount,
        currency: paymentOrder.currency,
        name: 'Canteen Zero Wait',
        description: `Payment for order ${orderId}`,
        order_id: paymentOrder.razorpayOrderId,
        prefill: paymentOrder.prefill,
        theme: {
          color: '#f97316',
        },
        handler: async (response) => {
          try {
            const verifiedOrder = await verifyRazorpayPayment({
              orderId,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            })

            if (
              verifiedOrder.paymentStatus === 'paid' &&
              verifiedOrder.orderStatus === 'confirmed' &&
              verifiedOrder.token
            ) {
              navigate(`/confirmation/${orderId}`, { replace: true })
            } else {
              setError('Payment verification is incomplete. Please contact the canteen.')
              setPaying(false)
            }
          } catch (err) {
            setError(
              err.message ||
                'Payment verification failed. Please check your order status before retrying.',
            )
            setPaying(false)
          }
        },
        modal: {
          ondismiss: async () => {
            try {
              await recordPaymentFailure({
                orderId,
                status: 'cancelled',
                reason: 'Payment window closed by customer.',
              })
            } catch {
              // The order remains unpaid if this request cannot be recorded.
            }
            setPaying(false)
          },
        },
      }

      const razorpay = new Razorpay(options)

      razorpay.on('payment.failed', async (response) => {
        try {
          await recordPaymentFailure({
            orderId,
            status: 'failed',
            reason: response.error?.description || 'Payment failed.',
          })
        } catch {
          // Keep the order unpaid if failure recording is unavailable.
        }

        setError(
          response.error?.description || 'Payment failed. You can try again.',
        )
        setPaying(false)
      })

      razorpay.open()
    } catch (err) {
      setError(err.message || 'Unable to start payment. Please try again.')
      setPaying(false)
    }
  }

  if (loading) {
    return <div className="mx-auto max-w-2xl px-4 py-16 text-center">Loading your order...</div>
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Order not found</h1>
        <p className="mt-2 text-gray-600">{error}</p>
        <Link to="/menu" className="mt-5 inline-block text-orange-600">
          Back to Menu
        </Link>
      </div>
    )
  }

  if (order.paymentStatus === 'paid' && order.token) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Payment already confirmed</h1>
        <p className="mt-2 text-gray-600">
          Your order token is {order.token}.
        </p>
        <Link
          to={`/confirmation/${orderId}`}
          className="mt-5 inline-block rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white"
        >
          View Confirmation
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <div className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-orange-600">
          Secure Test Payment
        </p>

        <h1 className="mt-2 text-2xl font-bold text-gray-900">
          Complete your payment
        </h1>

        <p className="mt-2 text-gray-600">
          Your order will be confirmed only after the server verifies successful payment.
        </p>

        <div className="mt-6 space-y-3 rounded-xl bg-orange-50 p-4">
          <div className="flex justify-between gap-4">
            <span className="text-gray-600">Order ID</span>
            <span className="font-medium">{order._id}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-gray-600">Pickup slot</span>
            <span className="font-medium">
              {order.pickupSlot?.label || order.pickupSlot?.window}
            </span>
          </div>
          <div className="flex justify-between gap-4 border-t border-orange-200 pt-3">
            <span className="font-semibold">Total amount</span>
            <span className="text-xl font-bold text-orange-700">
              ₹{order.totalAmount}
            </span>
          </div>
        </div>

        {error && (
          <div className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="button"
          onClick={handlePayment}
          disabled={paying || order.orderStatus !== 'awaiting_payment'}
          className="mt-6 w-full rounded-xl bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {paying ? 'Opening payment...' : `Pay ₹${order.totalAmount}`}
        </button>

        <Link
          to="/checkout"
          className="mt-4 block text-center text-sm text-gray-500 hover:text-orange-600"
        >
          Back to Checkout
        </Link>

        <p className="mt-5 text-center text-xs text-gray-400">
          Razorpay Test Mode · No real money will be charged.
        </p>
      </div>
    </div>
  )
}
