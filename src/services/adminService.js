
const API_URL = 'http://localhost:5000/api'

export async function fetchAdminOrders(adminKey) {
  const response = await fetch(`${API_URL}/orders`, {
    headers: {
      'x-admin-key': adminKey
    }
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch orders.')
  }

  return data.data || []
}

export async function updateOrderStatus(adminKey, orderId, status) {
  const response = await fetch(`${API_URL}/orders/${orderId}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-key': adminKey
    },
    body: JSON.stringify({ status })
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Failed to update order status.')
  }

  return data
}
