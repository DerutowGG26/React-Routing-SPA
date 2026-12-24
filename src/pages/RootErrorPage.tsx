import { Link, useRouteError } from 'react-router';

export function RootErrorPage() {
  const error = useRouteError();

  console.error(error);

  return (
    <main className="error-page">
      <section className="error-card">
        <h1>Something went wrong</h1>
        <p>
          We couldn&apos;t load the application data. Please try again or return to the catalog.
        </p>

        <Link to="/characters?page=1">Back to catalog</Link>
      </section>
    </main>
  );
}
