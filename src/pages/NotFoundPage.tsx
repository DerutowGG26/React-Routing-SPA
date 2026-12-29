import { Link } from 'react-router';

export function NotFoundPage() {
  return (
    <div>
      <h1>404 — Page not found</h1>
      <p>The requested route does not exist.</p>
      <Link to="/">Back to catalog</Link>
    </div>
  );
}
