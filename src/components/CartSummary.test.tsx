import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from '../store/cartStore';
import type { CartItem } from '../types/product';
import { CartSummary } from './CartSummary';

const mockItem1: CartItem = {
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
  quantity: 1,
};

const mockItem2: CartItem = {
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
  quantity: 2,
};

function renderCartSummary() {
  return render(
    <MemoryRouter>
      <CartSummary />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  localStorage.clear();
  useCartStore.setState({ items: [] });
});

describe('CartSummary', () => {
  it('displays zero items and $0.00 when the cart is empty', () => {
    renderCartSummary();

    expect(screen.getByText('Cart (0)')).toBeInTheDocument();
    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('$0.00')).toBeInTheDocument();
  });

  it('displays total items and formatted price for a non-empty cart', () => {
    useCartStore.setState({ items: [mockItem1, mockItem2] });

    renderCartSummary();

    expect(screen.getByText('Cart (3)')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('$154.55')).toBeInTheDocument();
  });

  it('renders a link pointing to /cart', () => {
    renderCartSummary();

    expect(screen.getByRole('link', { name: 'View cart →' })).toHaveAttribute('href', '/cart');
  });
});
