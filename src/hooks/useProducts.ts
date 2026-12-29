import { useEffect, useState } from 'react';
import type { Product } from '../types/product';
import { fetchProducts } from '../services/productsApi';

export interface UseProductsResult {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useProducts(): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      setIsLoading(true);
      if (retryCount > 0) {
        setError(null);
      }
      try {
        const data = await fetchProducts(controller.signal);

        if (!controller.signal.aborted) {
          setProducts(data);
        }
      } catch (caughtError: unknown) {
        if (controller.signal.aborted) {
          return;
        }

        setError(caughtError instanceof Error ? caughtError.message : 'Failed to load products');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void loadProducts();

    return () => {
      controller.abort();
    };
  }, [retryCount]);

  const retry = () => setRetryCount((currentCount) => currentCount + 1);

  return {
    products,
    isLoading,
    error,
    retry,
  };
}
