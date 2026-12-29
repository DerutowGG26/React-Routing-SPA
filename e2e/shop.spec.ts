import { expect, test } from '@playwright/test';
import type { Product } from '../src/types/product';

const productTitle = 'Test Product';

const mockProducts: Product[] = [
  {
    id: 1,
    title: productTitle,
    price: 19.99,
    description: 'Product for E2E tests',
    category: 'electronics',
    image: 'https://example.com/test-product.png',
    rating: {
      rate: 4.5,
      count: 100,
    },
  },
];

test.describe('Mini Shop', () => {
  test.beforeEach(async ({ page }) => {
    await page.route('https://fakestoreapi.com/products', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockProducts),
      });
    });

    await page.goto('/');
  });

  test('adds a product to the cart', async ({ page }) => {
    await expect(page.getByRole('heading', { name: productTitle })).toBeVisible();
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByText('Cart (1)')).toBeVisible();
  });

  test('updates product quantity in the cart', async ({ page }) => {
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.getByRole('link', { name: 'View cart →' }).click();
    await page.getByRole('button', { name: 'Increase quantity' }).click();
    await expect(page.getByText('Cart (2)')).toBeVisible();
    await page.getByRole('button', { name: 'Decrease quantity' }).click();
    await expect(page.getByText('Cart (1)')).toBeVisible();
  });

  test('persists cart items after page reload', async ({ page }) => {
    await page.getByRole('button', { name: 'Add to cart' }).click();
    await page.getByRole('link', { name: 'View cart →' }).click();
    await expect(page.getByRole('heading', { name: 'Cart' })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: productTitle })).toBeVisible();
    await expect(page.getByText('Cart (1)')).toBeVisible();
    await expect(page.getByText('Total items: 1')).toBeVisible();
  });

  test('toggles between light and dark themes', async ({ page }) => {
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.getByRole('button', { name: 'Switch to dark mode' }).click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await page.getByRole('button', { name: 'Switch to light mode' }).click();
    await expect(html).toHaveAttribute('data-theme', 'light');
  });
});
