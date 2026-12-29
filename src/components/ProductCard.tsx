import type { Product } from '../types/product';

export interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const formattedPrice = `$${product.price.toFixed(2)}`;

  const handleAddToCart = () => {
    onAddToCart(product);
  };

  return (
    <article>
      <img src={product.image} alt={product.title} loading="lazy" />
      <p>{product.category}</p>
      <h2>{product.title}</h2>
      <p>{formattedPrice}</p>
      <p>
        Rating: {product.rating.rate} ({product.rating.count} reviews)
      </p>
      <button type="button" onClick={handleAddToCart}>
        Add to cart
      </button>
    </article>
  );
}
