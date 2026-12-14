
const API_BASE_URL = 'http://localhost:5000/api';

async function handleResponse(response) {
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Payment request failed.');
  }

  return result.data;
}

export async function fetchOrder(orderId) {
  const response = await fetch(`${API_BASE_URL}/orders/${orderId}`);
  return handleResponse(response);
}

export async function createRazorpayOrder(orderId) {
  const response = await fetch(`${API_BASE_URL}/payments/create-order`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ orderId }),
  });

  return handleResponse(response);
}

export async function verifyRazorpayPayment(paymentDetails) {
  const response = await fetch(`${API_BASE_URL}/payments/verify`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(paymentDetails),
  });

  return handleResponse(response);
}

export async function recordPaymentFailure(failureDetails) {
  const response = await fetch(`${API_BASE_URL}/payments/failure`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(failureDetails),
  });

  return handleResponse(response);
}
