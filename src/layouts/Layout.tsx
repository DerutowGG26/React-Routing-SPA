import { Link, Outlet } from 'react-router';
import { CartSummary } from '../components/CartSummary';

export function Layout() {
  return (
    <div>
      <header>
        <p>Mini Shop</p>
        <nav aria-label="Main navigation">
          <Link to="/">Catalog</Link>
        </nav>
        <CartSummary />
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
