import { Outlet } from 'react-router';

export function CharactersLayout() {
  return (
    <section className="characters-layout">
      <h1>Characters catalog</h1>

      <div className="characters-content">
        <div className="characters-list">
          \<p>Characters list will be here.</p>
        </div>

        <div className="details-panel">
          <Outlet />
        </div>
      </div>
    </section>
  );
}
