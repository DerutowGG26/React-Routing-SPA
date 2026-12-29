import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../hooks/useProducts';
import { useCartStore } from '../store/cartStore';

export function CatalogPage() {
  const { products, isLoading, error, retry } = useProducts();
  const addItem = useCartStore((state) => state.addItem);

  return (
    <section className="catalog-page">
      <h1 className="page-title">Products</h1>
      {isLoading && <output className="catalog-loading">Loading...</output>}
      {!isLoading && error !== null && (
        <div className="catalog-error">
          <p role="alert">{error}</p>
          <button type="button" className="catalog-error__button" onClick={retry}>
            Retry
          </button>
        </div>
      )}
      {!isLoading && error === null && products.length === 0 && (
        <p className="catalog-empty">No products found</p>
      )}
      {!isLoading && error === null && products.length > 0 && (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={addItem} />
          ))}
        </div>
      )}
    </section>
  );
}
