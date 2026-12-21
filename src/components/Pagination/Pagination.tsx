import { useSearchParams } from 'react-router';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export function Pagination({ currentPage, totalPages }: PaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  function goToPage(page: number) {
    const nextParams = new URLSearchParams(searchParams);

    nextParams.set('page', String(page));

    setSearchParams(nextParams);
  }

  if (totalPages < 1) {
    return null;
  }

  return (
    <nav className="pagination" aria-label="Character pagination">
      <button type="button" onClick={() => goToPage(currentPage - 1)} disabled={currentPage <= 1}>
        Previous
      </button>

      <span>
        Page {currentPage} of {totalPages}
      </span>

      <button
        type="button"
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage >= totalPages}
      >
        Next
      </button>
    </nav>
  );
}
