import { beforeEach, describe, expect, it } from 'vitest';
import type { CartItem, Product } from '../types/product';
import { selectCartTotal, selectTotalItems, useCartStore } from './cartStore';

const STORAGE_KEY = 'cart-storage';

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

beforeEach(() => {
  useCartStore.setState({ items: [] });
  localStorage.clear();
});

describe('initial state and selectors', () => {
  it('1. Начальная корзина пустая', () => {
    const state = useCartStore.getState();

    expect(state.items).toEqual([]);
    expect(selectTotalItems(state)).toBe(0);
    expect(selectCartTotal(state)).toBe(0);
  });

  it('8. Подсчёт общей стоимости', () => {
    const { addItem } = useCartStore.getState();

    addItem(mockProduct1);
    addItem(mockProduct1);
    addItem(mockProduct2);

    const total = selectCartTotal(useCartStore.getState());
    // 109.95 * 2 + 22.3 * 1 = 242.2
    expect(total).toBeCloseTo(242.2, 2);
  });

  it('9. Подсчёт общего количества', () => {
    const { addItem } = useCartStore.getState();

    addItem(mockProduct1);
    addItem(mockProduct1);
    addItem(mockProduct2);

    expect(selectTotalItems(useCartStore.getState())).toBe(3);
  });
});

describe('adding and removing items', () => {
  it('2. Добавление товара', () => {
    useCartStore.getState().addItem(mockProduct1);

    expect(useCartStore.getState().items).toEqual([{ ...mockProduct1, quantity: 1 }]);
  });

  it('3. Повторное добавление увеличивает количество', () => {
    const { addItem } = useCartStore.getState();

    addItem(mockProduct1);
    addItem(mockProduct1);

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0]).toEqual({ ...mockProduct1, quantity: 2 });
  });

  it('4. Удаление товара', () => {
    const { addItem, removeItem } = useCartStore.getState();

    addItem(mockProduct1);
    addItem(mockProduct2);
    removeItem(mockProduct1.id);

    expect(useCartStore.getState().items).toEqual([{ ...mockProduct2, quantity: 1 }]);
  });
});

describe('quantity updates and clearing', () => {
  it('5. Изменение количества', () => {
    const { addItem, updateQuantity } = useCartStore.getState();

    addItem(mockProduct1);
    updateQuantity(mockProduct1.id, 5);

    expect(useCartStore.getState().items[0]?.quantity).toBe(5);
  });

  it('6. Количество 0 удаляет товар', () => {
    const { addItem, updateQuantity } = useCartStore.getState();

    addItem(mockProduct1);
    updateQuantity(mockProduct1.id, 0);

    expect(useCartStore.getState().items).toEqual([]);
  });

  it('7. Очистка корзины', () => {
    const { addItem, clearCart } = useCartStore.getState();

    addItem(mockProduct1);
    addItem(mockProduct2);
    clearCart();

    expect(useCartStore.getState().items).toEqual([]);
  });
});

describe('localStorage persistence', () => {
  it('10. Сохранение и восстановление из localStorage', async () => {
    useCartStore.getState().addItem(mockProduct1);
    useCartStore.getState().addItem(mockProduct2);

    const raw = localStorage.getItem(STORAGE_KEY);
    expect(raw).not.toBeNull();
    if (!raw) {
      throw new Error(`Ключ "${STORAGE_KEY}" не найден в localStorage`);
    }

    const parsed = JSON.parse(raw) as {
      state: { items: CartItem[] };
    };

    expect(Object.keys(parsed.state)).toEqual(['items']);
    expect(parsed.state.items).toEqual([
      { ...mockProduct1, quantity: 1 },
      { ...mockProduct2, quantity: 1 },
    ]);

    useCartStore.setState({ items: [] });
    expect(useCartStore.getState().items).toEqual([]);

    localStorage.setItem(STORAGE_KEY, raw);
    await useCartStore.persist.rehydrate();

    expect(useCartStore.getState().items).toEqual([
      { ...mockProduct1, quantity: 1 },
      { ...mockProduct2, quantity: 1 },
    ]);
  });
});
