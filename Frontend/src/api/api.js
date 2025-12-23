const BASE_URL = "http://127.0.0.1:8000/api";

/* Get all categories */
export const getCategories = async () => {
  const response = await fetch(`${BASE_URL}/categories/`);

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
};

/* Get products by category */
export const getProductsByCategory = async (categoryId) => {
  const response = await fetch(
    `${BASE_URL}/product/?category_id=${categoryId}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
};

/* Create order */
export const createOrder = async (items) => {
  const response = await fetch(`${BASE_URL}/orders/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ items }),
  });

  if (!response.ok) {
    throw new Error("Failed to create order");
  }

  return response.json();
};