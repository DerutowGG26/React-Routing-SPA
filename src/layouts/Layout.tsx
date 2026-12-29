import { Link, Outlet } from 'react-router';

export function Layout() {
  return (
    <div>
      <header>
        <nav aria-label="Main navigation">
          <Link to="/">Catalog</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
