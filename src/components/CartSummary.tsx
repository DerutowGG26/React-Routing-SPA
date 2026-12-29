import { Link } from 'react-router';
import { selectCartTotal, selectTotalItems, useCartStore } from '../store/cartStore';

export function CartSummary() {
  const totalItems = useCartStore(selectTotalItems);
  const total = useCartStore(selectCartTotal);
  const formattedTotal = `$${total.toFixed(2)}`;

  return (
    <section aria-label="Cart summary">
      <p>Cart ({totalItems})</p>
      <dl>
        <div>
          <dt>Items</dt>
          <dd>{totalItems}</dd>
        </div>
        <div>
          <dt>Total</dt>
          <dd>{formattedTotal}</dd>
        </div>
      </dl>
      <Link to="/cart">View cart →</Link>
    </section>
  );
}
