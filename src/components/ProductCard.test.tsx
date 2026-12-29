import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { Product } from '../types/product';
import { ProductCard } from './ProductCard';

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

describe('ProductCard', () => {
  it('renders product details', () => {
    render(<ProductCard product={mockProduct} onAddToCart={vi.fn()} />);

    expect(screen.getByText(`$${mockProduct.price.toFixed(2)}`)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.category)).toBeInTheDocument();
    expect(screen.getByText('$109.95')).toBeInTheDocument();
    expect(screen.getByText('Rating: 3.9 (120 reviews)')).toBeInTheDocument();
  });

  it('renders product image with alt text and src URL', () => {
    render(<ProductCard product={mockProduct} onAddToCart={vi.fn()} />);

    const image = screen.getByRole('img', { name: mockProduct.title });
    expect(image).toHaveAttribute('alt', mockProduct.title);
    expect(image).toHaveAttribute('src', mockProduct.image);
  });

  it('calls onAddToCart with the product when button is clicked', async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();
    render(<ProductCard product={mockProduct} onAddToCart={onAddToCart} />);

    await user.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(onAddToCart).toHaveBeenCalledTimes(1);
    expect(onAddToCart).toHaveBeenCalledWith(mockProduct);
  });
});
