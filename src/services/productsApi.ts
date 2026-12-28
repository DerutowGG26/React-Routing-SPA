import type { Product } from '../types/product';

const PRODUCTS_API_URL = 'https://fakestoreapi.com/products';

function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const product = value as Record<string, unknown>;
  const rating = product.rating;

  if (typeof rating !== 'object' || rating === null) {
    return false;
  }

  const productRating = rating as Record<string, unknown>;

  return (
    typeof product.id === 'number' &&
    typeof product.title === 'string' &&
    typeof product.price === 'number' &&
    typeof product.description === 'string' &&
    typeof product.category === 'string' &&
    typeof product.image === 'string' &&
    typeof productRating.rate === 'number' &&
    typeof productRating.count === 'number'
  );
}

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch(PRODUCTS_API_URL);

  if (!response.ok) {
    const details = response.statusText
      ? `${response.status} ${response.statusText}`
      : String(response.status);

    throw new Error(`Failed to fetch products: ${details}`);
  }

  const data: unknown = await response.json();

  if (!Array.isArray(data) || !data.every((item) => isProduct(item))) {
    throw new Error('Failed to fetch products: invalid response data');
  }

  return data;
}
