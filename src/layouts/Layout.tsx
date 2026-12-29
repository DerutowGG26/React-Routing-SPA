import { Link, Outlet } from 'react-router';
import { CartSummary } from '../components/CartSummary';
import { ThemeToggle } from '../components/ThemeToggle';

export function Layout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <p className="site-brand">Mini Shop</p>
        <nav className="site-nav" aria-label="Main navigation">
          <Link to="/">Catalog</Link>
        </nav>
        <ThemeToggle />
        <CartSummary />
      </header>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
