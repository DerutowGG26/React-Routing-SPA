import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from '../store/cartStore';
import type { CartItem } from '../types/product';
import { CartPage } from './CartPage';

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

function renderCartPage() {
  return render(
    <MemoryRouter>
      <CartPage />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  useCartStore.setState({ items: [] });
  localStorage.clear();
});

describe('CartPage rendering', () => {
  it('renders empty cart state with link to catalog', () => {
    renderCartPage();

    expect(screen.getByText('Empty cart')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to catalog' })).toHaveAttribute('href', '/');
  });

  it('renders items currently in the cart', () => {
    useCartStore.setState({ items: [mockItem1, mockItem2] });

    renderCartPage();

    expect(screen.getByRole('heading', { name: mockItem1.title })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: mockItem2.title })).toBeInTheDocument();
  });
});

describe('CartPage item actions', () => {
  it('updates item quantity in store on increase and decrease', async () => {
    const user = userEvent.setup();
    useCartStore.setState({ items: [mockItem1] });
    renderCartPage();

    await user.click(
      screen.getByRole('button', {
        name: 'Increase quantity of Backpack',
      }),
    );
    expect(useCartStore.getState().items[0]?.quantity).toBe(2);

    await user.click(
      screen.getByRole('button', {
        name: 'Decrease quantity of Backpack',
      }),
    );
    expect(useCartStore.getState().items[0]?.quantity).toBe(1);

    await user.click(screen.getByRole('button', { name: 'Decrease quantity of Backpack' }));
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('removes item from store when Remove is clicked', async () => {
    const user = userEvent.setup();
    useCartStore.setState({ items: [mockItem1, mockItem2] });
    renderCartPage();

    const firstRemoveButton = screen.getByRole('button', {
      name: 'Remove Backpack from cart',
    });
    await user.click(firstRemoveButton);

    expect(useCartStore.getState().items).toEqual([mockItem2]);
    expect(screen.queryByRole('heading', { name: mockItem1.title })).not.toBeInTheDocument();
  });
});

describe('CartPage totals', () => {
  it('recalculates total items and total price on updates', async () => {
    const user = userEvent.setup();

    useCartStore.setState({
      items: [mockItem1, mockItem2],
    });

    renderCartPage();

    expect(screen.getByText('Total items: 3')).toBeInTheDocument();
    expect(screen.getByText('Total: $154.55')).toBeInTheDocument();

    const increaseButton = screen.getByRole('button', {
      name: 'Increase quantity of Backpack',
    });

    await user.click(increaseButton);

    expect(screen.getByText('Total items: 4')).toBeInTheDocument();
    expect(screen.getByText('Total: $264.50')).toBeInTheDocument();
  });
});
