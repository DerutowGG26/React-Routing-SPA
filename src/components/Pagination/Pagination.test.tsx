import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useSearchParams } from 'react-router';
import { describe, expect, it } from 'vitest';
import { Pagination } from './Pagination';

function PaginationTestRoute({ totalPages }: { totalPages: number }) {
  const [searchParams] = useSearchParams();
  const currentPage = Number(searchParams.get('page') ?? '1');

  return (
    <>
      <Pagination currentPage={currentPage} totalPages={totalPages} />
      <output data-testid="search-params">{searchParams.toString()}</output>
    </>
  );
}

function renderPagination(initialUrl: string, totalPages: number) {
  return render(
    <MemoryRouter initialEntries={[initialUrl]}>
      <Routes>
        <Route path="/characters" element={<PaginationTestRoute totalPages={totalPages} />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('Pagination navigation', () => {
  it('moves to the next page and preserves the search query', () => {
    renderPagination('/characters?page=1&search=rick', 3);

    fireEvent.click(screen.getByRole('button', { name: 'Next' }));

    expect(screen.getByTestId('search-params')).toHaveTextContent('page=2&search=rick');
  });

  it('moves to the previous page and preserves the search query', () => {
    renderPagination('/characters?page=2&search=rick', 3);

    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));

    expect(screen.getByTestId('search-params')).toHaveTextContent('page=1&search=rick');
  });
});

describe('Pagination boundaries', () => {
  it('disables Previous on the first page', () => {
    renderPagination('/characters?page=1', 3);

    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled();
  });

  it('disables Next on the last page', () => {
    renderPagination('/characters?page=3', 3);

    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });
});

describe('Pagination visibility', () => {
  it('does not render when there are no pages', () => {
    renderPagination('/characters?page=1', 0);

    expect(
      screen.queryByRole('navigation', { name: 'Character pagination' }),
    ).not.toBeInTheDocument();
  });
});
