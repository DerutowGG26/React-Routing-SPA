import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Product } from '../types/product';
import { fetchProducts } from './productsApi';

const mockProduct: Product = {
  id: 1,
  title: 'Backpack',
  price: 109.95,
  description: 'Everyday laptop backpack',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg',
  rating: {
    rate: 3.9,
    count: 120,
  },
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('fetchProducts', () => {
  it('returns products when the response is OK', async () => {
    const { signal } = new AbortController();
    const response = new Response(JSON.stringify([mockProduct]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
    const fetchMock = vi.fn().mockResolvedValue(response);
    vi.stubGlobal('fetch', fetchMock);

    const products = await fetchProducts(signal);

    expect(fetchMock).toHaveBeenCalledWith('https://fakestoreapi.com/products', { signal });
    expect(products).toEqual([mockProduct]);
  });

  it('throws an error with status details on HTTP error', async () => {
    const { signal } = new AbortController();
    const response = new Response('Server error', {
      status: 500,
      statusText: 'Internal Server Error',
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));

    await expect(fetchProducts(signal)).rejects.toThrow('500');
  });

  it('throws on invalid response data', async () => {
    const { signal } = new AbortController();
    const invalidItem = { id: 1, title: 'Incomplete product' };
    const response = new Response(JSON.stringify([invalidItem]), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));

    await expect(fetchProducts(signal)).rejects.toThrow(/invalid response data/iu);
  });
});
