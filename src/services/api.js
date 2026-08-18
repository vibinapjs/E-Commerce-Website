const API_URL = import.meta.env.VITE_API_URL;

console.log("API URL:", API_URL);

if (!API_URL) {
  throw new Error("VITE_API_URL is not defined in the .env file");
}

async function getProducts() {
  const response = await fetch(`${API_URL}/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
}

async function getProduct(id) {
  const response = await fetch(`${API_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product");
  }

  return response.json();
}

async function getCategories() {
  const response = await fetch(
    `${API_URL}/products/categories`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch categories");
  }

  return response.json();
}

async function getProductsByCategory(category) {
  const response = await fetch(
    `${API_URL}/products/category/${encodeURIComponent(category)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch category products");
  }

  return response.json();
}

export {
  getProducts,
  getProduct,
  getCategories,
  getProductsByCategory,
};