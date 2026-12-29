import { Link } from 'react-router';
import { CartItemRow } from '../components/CartItemRow';
import { selectCartTotal, selectTotalItems, useCartStore } from '../store/cartStore';

export function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  const totalItems = useCartStore(selectTotalItems);
  const total = useCartStore(selectCartTotal);
  const formattedTotal = `$${total.toFixed(2)}`;

  return (
    <section>
      <h1>Cart</h1>
      {items.length === 0 ? (
        <div>
          <p>Empty cart</p>
          <Link to="/">Back to catalog</Link>
        </div>
      ) : (
        <>
          <div>
            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onQuantityChange={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>
          <div>
            <p>Total items: {totalItems}</p>
            <p>Total: {formattedTotal}</p>
          </div>
        </>
      )}
    </section>
  );
}
