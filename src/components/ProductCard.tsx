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
    <article className="product-card">
      <img className="product-card__image" src={product.image} alt={product.title} loading="lazy" />
      <p className="product-card__category">{product.category}</p>
      <h2 className="product-card__title">{product.title}</h2>
      <p className="product-card__price">{formattedPrice}</p>
      <p className="product-card__rating">
        Rating: {product.rating.rate} ({product.rating.count} reviews)
      </p>
      <button type="button" className="product-card__button" onClick={handleAddToCart}>
        Add to cart
      </button>
    </article>
  );
}
