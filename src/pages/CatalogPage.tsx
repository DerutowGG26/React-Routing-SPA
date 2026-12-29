import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import { useCartStore } from '../store/cartStore';

export function CatalogPage() {
  const { products, isLoading, error, retry } = useProducts();
  const addItem = useCartStore((state) => state.addItem);

  return (
    <section>
      <h1>Products</h1>
      {isLoading && <output>Loading...</output>}
      {!isLoading && error !== null && (
        <div>
          <p role="alert">{error}</p>
          <button type="button" onClick={retry}>
            Retry
          </button>
        </div>
      )}
      {!isLoading && error === null && products.length === 0 && <p>No products found</p>}
      {!isLoading && error === null && products.length > 0 && (
        <div>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={addItem} />
          ))}
        </div>
      )}
    </section>
  );
}
