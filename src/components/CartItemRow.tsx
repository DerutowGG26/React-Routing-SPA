import type { CartItem } from '../types/product';

export interface CartItemRowProps {
  item: CartItem;
  onQuantityChange: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export function CartItemRow({ item, onQuantityChange, onRemove }: CartItemRowProps) {
  const formattedPrice = `$${item.price.toFixed(2)}`;

  return (
    <article className="cart-item">
      <img className="cart-item__image" src={item.image} alt={item.title} loading="lazy" />
      <h2 className="cart-item__title">{item.title}</h2>
      <p className="cart-item__price">{formattedPrice}</p>
      <div className="cart-item__quantity">
        <button
          type="button"
          className="cart-item__quantity-button"
          aria-label={`Decrease quantity of ${item.title}`}
          onClick={() => onQuantityChange(item.id, item.quantity - 1)}
        >
          −
        </button>
        <span className="cart-item__quantity-value">{item.quantity}</span>
        <button
          type="button"
          className="cart-item__quantity-button"
          aria-label={`Increase quantity of ${item.title}`}
          onClick={() => onQuantityChange(item.id, item.quantity + 1)}
        >
          +
        </button>
      </div>
      <button
        type="button"
        className="cart-item__remove"
        aria-label={`Remove ${item.title} from cart`}
        onClick={() => onRemove(item.id)}
      >
        Remove
      </button>
    </article>
  );
}
