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
    <section className="cart-page">
      <h1 className="page-title">Cart</h1>
      {items.length === 0 ? (
        <div className="cart-empty">
          <p>Empty cart</p>
          <Link to="/" className="cart-empty__link">
            Back to catalog
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onQuantityChange={updateQuantity}
                onRemove={removeItem}
              />
            ))}
          </div>
          <div className="cart-total">
            <p className="cart-total__items">Total items: {totalItems}</p>
            <p className="cart-total__price">Total: {formattedTotal}</p>
          </div>
        </>
      )}
    </section>
  );
}
