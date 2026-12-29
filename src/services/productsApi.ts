import type { Product, ProductRating } from '../types/product';

const PRODUCTS_API_URL = 'https://fakestoreapi.com/products';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isProductRating(value: unknown): value is ProductRating {
  if (!isRecord(value)) {
    return false;
  }

  return typeof value.rate === 'number' && typeof value.count === 'number';
}

function isProduct(value: unknown): value is Product {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === 'number' &&
    typeof value.title === 'string' &&
    typeof value.price === 'number' &&
    typeof value.description === 'string' &&
    typeof value.category === 'string' &&
    typeof value.image === 'string' &&
    isProductRating(value.rating)
  );
}

function isProductArray(value: unknown): value is Product[] {
  return Array.isArray(value) && value.every((item) => isProduct(item));
}

export async function fetchProducts(signal: AbortSignal): Promise<Product[]> {
  const response = await fetch(PRODUCTS_API_URL, { signal });

  if (!response.ok) {
    const details = response.statusText
      ? `${response.status} ${response.statusText}`
      : String(response.status);
    throw new Error(`Failed to fetch products: ${details}`);
  }

  const data: unknown = await response.json();

  if (!isProductArray(data)) {
    throw new Error('Failed to fetch products: invalid response data');
  }

  return data;
}
