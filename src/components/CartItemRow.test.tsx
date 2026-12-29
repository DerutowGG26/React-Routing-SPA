import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { CartItem } from '../types/product';
import { CartItemRow } from './CartItemRow';

const mockItem: CartItem = {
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

function renderRow() {
  const onQuantityChange = vi.fn();
  const onRemove = vi.fn();
  render(<CartItemRow item={mockItem} onQuantityChange={onQuantityChange} onRemove={onRemove} />);
  return { onQuantityChange, onRemove };
}

describe('CartItemRow', () => {
  it('renders title, price, and quantity', () => {
    renderRow();

    expect(screen.getByRole('heading', { name: mockItem.title })).toBeInTheDocument();
    expect(screen.getByText('$109.95')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('calls onQuantityChange with (1, 2) on increase', async () => {
    const user = userEvent.setup();
    const { onQuantityChange } = renderRow();

    await user.click(screen.getByRole('button', { name: 'Increase quantity of Backpack' }));

    expect(onQuantityChange).toHaveBeenCalledTimes(1);
    expect(onQuantityChange).toHaveBeenCalledWith(1, 2);
  });

  it('calls onQuantityChange with (1, 0) on decrease', async () => {
    const user = userEvent.setup();
    const { onQuantityChange } = renderRow();

    await user.click(screen.getByRole('button', { name: 'Decrease quantity of Backpack' }));

    expect(onQuantityChange).toHaveBeenCalledTimes(1);
    expect(onQuantityChange).toHaveBeenCalledWith(1, 0);
  });

  it('calls onRemove with (1) when Remove is clicked', async () => {
    const user = userEvent.setup();
    const { onRemove } = renderRow();

    await user.click(
      screen.getByRole('button', {
        name: 'Remove Backpack from cart',
      }),
    );

    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onRemove).toHaveBeenCalledWith(1);
  });
});
