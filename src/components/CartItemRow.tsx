import type { CartItem } from '../types/product';

export interface CartItemRowProps {
  item: CartItem;
  onQuantityChange: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export function CartItemRow({ item, onQuantityChange, onRemove }: CartItemRowProps) {
  const formattedPrice = `$${item.price.toFixed(2)}`;

  return (
    <article>
      <img src={item.image} alt={item.title} loading="lazy" />
      <h2>{item.title}</h2>
      <p>{formattedPrice}</p>
      <div>
        <button
          type="button"
          aria-label={`Decrease quantity of ${item.title}`}
          onClick={() => onQuantityChange(item.id, item.quantity - 1)}
        >
          −
        </button>
        <span>{item.quantity}</span>
        <button
          type="button"
          aria-label={`Increase quantity of ${item.title}`}
          onClick={() => onQuantityChange(item.id, item.quantity + 1)}
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.title} from cart`}
      >
        Remove
      </button>
    </article>
  );
}
