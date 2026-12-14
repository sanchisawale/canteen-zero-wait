
import { useCallback, useEffect, useState } from 'react'
import {
  RefreshCw,
  Clock,
  CheckCircle2,
  ChefHat,
  PackageCheck,
  AlertCircle
} from 'lucide-react'
import {
  fetchAdminOrders,
  updateOrderStatus
} from '../../services/adminService'

const ACTIVE_STATUSES = ['confirmed', 'preparing', 'ready']

const STATUS_LABELS = {
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  ready: 'Ready',
  completed: 'Completed'
}

function formatTime(date) {
  return new Date(date).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  })
}

export default function AdminDashboard({ adminKey, onLogout }) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const loadOrders = useCallback(async () => {
  try {
    const data = await fetchAdminOrders(adminKey)

    // Only paid orders should appear in the kitchen dashboard.
    setOrders(data.filter((order) => order.paymentStatus === 'paid'))
    setError('')
  } catch (err) {
    setError(err.message || 'Unable to load orders.')
  } finally {
    setLoading(false)
  }
}, [adminKey])

  useEffect(() => {
  let ignore = false

  async function getOrders() {
    try {
      const data = await fetchAdminOrders(adminKey)

      if (!ignore) {
        setOrders(data.filter((order) => order.paymentStatus === 'paid'))
        setError('')
      }
    } catch (err) {
      if (!ignore) {
        setError(err.message || 'Unable to load orders.')
      }
    } finally {
      if (!ignore) {
        setLoading(false)
      }
    }
  }

  getOrders()

  return () => {
    ignore = true
  }
}, [adminKey])

  async function handleStatusUpdate(orderId, status) {
    try {
      setUpdatingId(orderId)
      setError('')

      await updateOrderStatus(adminKey, orderId, status)
      await loadOrders()
    } catch (err) {
      setError(err.message || 'Could not update order.')
    } finally {
      setUpdatingId(null)
    }
  }

  const activeOrders = orders.filter((order) =>
    ACTIVE_STATUSES.includes(order.orderStatus)
  )

  const completedOrders = orders.filter(
    (order) => order.orderStatus === 'completed'
  )

  function getNextAction(status) {
    if (status === 'confirmed') {
      return { label: 'Start Preparing', next: 'preparing' }
    }

    if (status === 'preparing') {
      return { label: 'Mark Ready', next: 'ready' }
    }

    if (status === 'ready') {
      return { label: 'Complete Order', next: 'completed' }
    }

    return null
  }

  function OrderCard({ order }) {
    const action = getNextAction(order.orderStatus)

    return (
      <article className="rounded-2xl border border-orange-100 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-orange-600">
              Pickup Token
            </p>
            <h3 className="mt-1 text-2xl font-bold text-espresso-900">
              {order.token || 'Not assigned'}
            </h3>
          </div>

          <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-medium text-orange-700">
            {STATUS_LABELS[order.orderStatus] || order.orderStatus}
          </span>
        </div>

        <div className="mt-4 border-t border-stone-100 pt-4">
          <p className="font-semibold">{order.studentName}</p>
          <p className="text-sm text-stone-500">
            Student ID: {order.studentId}
          </p>
          <p className="mt-2 text-sm text-stone-600">
            {order.items.map((item) =>
              `${item.name} × ${item.quantity}`
            ).join(', ')}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-cream-50 p-3">
          <div>
            <p className="text-xs text-stone-500">Pickup Slot</p>
            <p className="text-sm font-semibold">
              {order.pickupSlot?.label}
            </p>
            <p className="text-xs text-stone-500">
              {order.pickupSlot?.window}
            </p>
          </div>

          <div>
            <p className="text-xs text-stone-500">Amount Paid</p>
            <p className="text-sm font-semibold">
              ₹{Number(order.totalAmount).toFixed(2)}
            </p>
            <p className="text-xs text-stone-500">
              {formatTime(order.createdAt)}
            </p>
          </div>
        </div>

        {action && (
          <button
            type="button"
            disabled={updatingId === order._id}
            onClick={() => handleStatusUpdate(order._id, action.next)}
            className="mt-4 w-full rounded-xl bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {updatingId === order._id ? 'Updating...' : action.label}
          </button>
        )}
      </article>
    )
  }

  return (
    <div>
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-orange-600">
            Canteen Zero Wait
          </p>
          <h1 className="mt-1 text-3xl font-bold">Kitchen Dashboard</h1>
          <p className="mt-2 text-sm text-stone-500">
            Manage paid orders and update kitchen progress.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={loadOrders}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 font-medium hover:bg-stone-50 disabled:opacity-50"
          >
            <RefreshCw size={17} />
            Refresh
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="rounded-xl border border-stone-200 bg-white px-4 py-2 font-medium hover:bg-stone-50"
          >
            Logout
          </button>
        </div>
      </header>

      {error && (
        <div className="mb-5 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <Clock className="text-orange-500" />
          <p className="mt-3 text-3xl font-bold">{activeOrders.length}</p>
          <p className="text-sm text-stone-500">Active Orders</p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <ChefHat className="text-orange-500" />
          <p className="mt-3 text-3xl font-bold">
            {orders.filter((order) => order.orderStatus === 'preparing').length}
          </p>
          <p className="text-sm text-stone-500">Being Prepared</p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <PackageCheck className="text-orange-500" />
          <p className="mt-3 text-3xl font-bold">{completedOrders.length}</p>
          <p className="text-sm text-stone-500">Completed Orders</p>
        </div>
      </div>

      {loading ? (
        <p className="py-10 text-center text-stone-500">Loading orders...</p>
      ) : (
        <>
          <section>
            <h2 className="mb-4 text-xl font-bold">Active Kitchen Orders</h2>

            {activeOrders.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-10 text-center">
                <CheckCircle2 className="mx-auto text-green-600" size={32} />
                <p className="mt-3 font-semibold">No active paid orders</p>
                <p className="mt-1 text-sm text-stone-500">
                  New confirmed orders will appear here.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {activeOrders.map((order) => (
                  <OrderCard key={order._id} order={order} />
                ))}
              </div>
            )}
          </section>

          <section className="mt-10">
            <h2 className="mb-4 text-xl font-bold">Completed Orders</h2>

            {completedOrders.length === 0 ? (
              <p className="text-sm text-stone-500">
                No completed orders yet.
              </p>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {completedOrders.map((order) => (
                  <OrderCard key={order._id} order={order} />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}
