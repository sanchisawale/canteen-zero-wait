
const API_BASE_URL = 'http://localhost:5000/api';

export async function fetchMenuItems() {
  const response = await fetch(`${API_BASE_URL}/menu`);

  if (!response.ok) {
    throw new Error('Unable to fetch the menu from the server.');
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || 'Failed to load menu.');
  }

  return result.data.filter((item) => item.isAvailable);
}
