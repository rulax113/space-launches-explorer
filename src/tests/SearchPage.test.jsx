import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import SearchPage from '../pages/SearchPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
  },
});

describe('SearchPage', () => {
  it('wyswietla tekst ladowania', () => {
    render(
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <SearchPage />
        </QueryClientProvider>
      </BrowserRouter>
    );

    expect(screen.getByText('Ladowanie...')).toBeInTheDocument();
  });

  it('renderuje sie bez bledow', () => {
    const { container } = render(
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <SearchPage />
        </QueryClientProvider>
      </BrowserRouter>
    );

    expect(container).toBeTruthy();
  });
});