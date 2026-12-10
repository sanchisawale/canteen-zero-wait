
const API_BASE_URL = 'http://localhost:5000/api';

export async function createOrder(orderDetails) {
  const response = await fetch(`${API_BASE_URL}/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(orderDetails),
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Unable to create your order.');
  }

  return result.data;
}