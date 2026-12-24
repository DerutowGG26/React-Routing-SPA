import { NavLink, Outlet } from 'react-router';

const getLinkClassName = ({ isActive }: { isActive: boolean }): string =>
  isActive ? 'nav-link active' : 'nav-link';

export function RootLayout() {
  return (
    <div className="root-layout">
      <header className="header">
        <nav className="nav" aria-label="Main navigation">
          <NavLink to="/characters" className={getLinkClassName}>
            Characters
          </NavLink>
          <NavLink to="/about" className={getLinkClassName}>
            About
          </NavLink>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
