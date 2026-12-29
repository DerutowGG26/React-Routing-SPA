import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { App } from './App';
import { ThemeProvider } from './context/ThemeContext';

describe('App', () => {
  it('renders the catalog page at the root route', () => {
    render(
      <ThemeProvider>
        <MemoryRouter initialEntries={['/']}>
          <App />
        </MemoryRouter>
      </ThemeProvider>,
    );

    expect(screen.getByRole('heading', { name: 'Products' })).toBeInTheDocument();
  });
});
