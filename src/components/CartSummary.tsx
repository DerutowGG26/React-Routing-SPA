import { Link } from 'react-router';
import { selectCartTotal, selectTotalItems, useCartStore } from '../store/cartStore';

export function CartSummary() {
  const totalItems = useCartStore(selectTotalItems);
  const total = useCartStore(selectCartTotal);
  const formattedTotal = `$${total.toFixed(2)}`;

  return (
    <section className="cart-summary" aria-label="Cart summary">
      <p className="cart-summary__title">Cart ({totalItems})</p>
      <dl className="cart-summary__details">
        <div className="cart-summary__row">
          <dt className="cart-summary__label">Items</dt>
          <dd className="cart-summary__value">{totalItems}</dd>
        </div>
        <div className="cart-summary__row">
          <dt className="cart-summary__label">Total</dt>
          <dd className="cart-summary__value">{formattedTotal}</dd>
        </div>
      </dl>
      <Link to="/cart" className="cart-summary__link">
        View cart →
      </Link>
    </section>
  );
}
