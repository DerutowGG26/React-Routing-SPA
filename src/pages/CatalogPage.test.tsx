import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useProducts } from '../hooks/useProducts';
import type { UseProductsResult } from '../hooks/useProducts';
import { useCartStore } from '../store/cartStore';
import type { Product } from '../types/product';
import { CatalogPage } from './CatalogPage';

vi.mock('../hooks/useProducts', () => ({
  useProducts: vi.fn(),
}));

const mockedUseProducts = vi.mocked(useProducts);

const mockProduct1: Product = {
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

const mockProduct2: Product = {
  id: 2,
  title: 'T-Shirt',
  price: 22.3,
  description: 'Slim-fitting cotton T-shirt',
  category: "men's clothing",
  image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg',
  rating: {
    rate: 4.1,
    count: 259,
  },
};

function mockProductsState(overrides: Partial<UseProductsResult> = {}): void {
  mockedUseProducts.mockReturnValue({
    products: [],
    isLoading: false,
    error: null,
    retry: vi.fn(),
    ...overrides,
  });
}

beforeEach(() => {
  vi.resetAllMocks();
  useCartStore.setState({ items: [] });
  localStorage.clear();
});

describe('CatalogPage loading and error states', () => {
  it('shows loading state while products are loading', () => {
    mockProductsState({ isLoading: true });

    render(<CatalogPage />);

    expect(screen.getByRole('status')).toHaveTextContent('Loading...');
  });

  it('shows error message and retry button on failure', () => {
    mockProductsState({ error: 'Failed to load products' });

    render(<CatalogPage />);

    expect(screen.getByRole('alert')).toHaveTextContent('Failed to load products');
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });

  it('calls retry when the Retry button is clicked', async () => {
    const user = userEvent.setup();
    const retry = vi.fn();
    mockProductsState({ error: 'Failed to load products', retry });

    render(<CatalogPage />);
    await user.click(screen.getByRole('button', { name: 'Retry' }));

    expect(retry).toHaveBeenCalledTimes(1);
  });
});

describe('CatalogPage empty and products states', () => {
  it('shows empty state when products array is empty', () => {
    mockProductsState({ products: [] });

    render(<CatalogPage />);

    expect(screen.getByText('No products found')).toBeInTheDocument();
  });

  it('renders products and adds the selected item to cart', async () => {
    const user = userEvent.setup();
    mockProductsState({ products: [mockProduct1, mockProduct2] });

    render(<CatalogPage />);

    expect(screen.getByRole('heading', { name: mockProduct1.title })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: mockProduct2.title })).toBeInTheDocument();

    const addButtons = screen.getAllByRole('button', { name: 'Add to cart' });
    expect(addButtons).toHaveLength(2);
    const [, secondAddButton] = addButtons;
    if (!secondAddButton) {
      throw new Error('Expected second Add to cart button');
    }
    await user.click(secondAddButton);

    expect(useCartStore.getState().items).toEqual([{ ...mockProduct2, quantity: 1 }]);
  });
});
