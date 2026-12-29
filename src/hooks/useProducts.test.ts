import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchProducts } from '../services/productsApi';
import type { Product } from '../types/product';
import { useProducts } from './useProducts';

vi.mock('../services/productsApi', () => ({
  fetchProducts: vi.fn(),
}));

const mockedFetchProducts = vi.mocked(fetchProducts);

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

beforeEach(() => {
  vi.resetAllMocks();
});

describe('useProducts loading and error states', () => {
  it('starts in loading state and resolves with products', async () => {
    const deferred: { resolve?: (items: Product[]) => void } = {};
    const pending = new Promise<Product[]>((resolve) => {
      deferred.resolve = resolve;
    });
    mockedFetchProducts.mockReturnValueOnce(pending);

    const { result } = renderHook(() => useProducts());
    expect(result.current.isLoading).toBe(true);

    deferred.resolve?.([mockProduct]);
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(result.current.products).toEqual([mockProduct]);
  });

  it('stores products and keeps error null on success', async () => {
    mockedFetchProducts.mockResolvedValueOnce([mockProduct]);

    const { result } = renderHook(() => useProducts());
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(result.current.products).toEqual([mockProduct]);
    expect(result.current.error).toBeNull();
  });

  it('sets error and stops loading when API fails', async () => {
    mockedFetchProducts.mockRejectedValueOnce(new Error('Request failed'));

    const { result } = renderHook(() => useProducts());
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(result.current.error).toBe('Request failed');
    expect(result.current.products).toEqual([]);
  });
});

describe('useProducts retry', () => {
  it('calls fetchProducts again when retry is invoked', async () => {
    mockedFetchProducts.mockRejectedValueOnce(new Error('Temporary error'));

    const { result } = renderHook(() => useProducts());
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(result.current.error).toBe('Temporary error');

    mockedFetchProducts.mockResolvedValueOnce([mockProduct]);
    act(() => {
      result.current.retry();
    });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(mockedFetchProducts).toHaveBeenCalledTimes(2);
    expect(result.current.products).toEqual([mockProduct]);
    expect(result.current.error).toBeNull();
  });
});

describe('useProducts cancellation on unmount', () => {
  it('aborts the request when the hook unmounts', () => {
    let requestSignal: AbortSignal | undefined;

    mockedFetchProducts.mockImplementationOnce((signal) => {
      requestSignal = signal;

      return new Promise<Product[]>((_, reject) => {
        signal.addEventListener('abort', () => {
          reject(new DOMException('Aborted', 'AbortError'));
        });
      });
    });

    const { unmount } = renderHook(() => useProducts());

    expect(requestSignal?.aborted).toBe(false);

    unmount();

    expect(requestSignal?.aborted).toBe(true);
  });
});

describe('useProducts cancellation on retry', () => {
  it('aborts the previous AbortSignal on retry', async () => {
    const signals: AbortSignal[] = [];

    mockedFetchProducts.mockImplementationOnce((signal) => {
      signals.push(signal);

      return new Promise<Product[]>((_, reject) => {
        signal.addEventListener('abort', () => {
          reject(new DOMException('Aborted', 'AbortError'));
        });
      });
    });

    const { result } = renderHook(() => useProducts());

    expect(signals[0]?.aborted).toBe(false);

    mockedFetchProducts.mockImplementationOnce((signal) => {
      signals.push(signal);
      return Promise.resolve([mockProduct]);
    });
    act(() => {
      result.current.retry();
    });
    expect(signals[0]?.aborted).toBe(true);
    expect(signals[1]?.aborted).toBe(false);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(result.current.products).toEqual([mockProduct]);
    expect(result.current.error).toBeNull();
  });
});
