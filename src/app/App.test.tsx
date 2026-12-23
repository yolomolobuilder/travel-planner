import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { App } from './App';

function renderApp(initialPath = '/') {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[initialPath]}>
        <App />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('App scaffold', () => {
  it('renders the My Trips heading and route preview', () => {
    renderApp('/');
    expect(screen.getByRole('heading', { name: 'My Trips' })).toBeInTheDocument();
    expect(screen.getByText('Sofia')).toBeInTheDocument();
    expect(screen.getByText('Vienna')).toBeInTheDocument();
    expect(screen.getByText('Prague')).toBeInTheDocument();
  });

  it('toggles between light and dark theme', async () => {
    const user = userEvent.setup();
    renderApp('/');

    expect(document.documentElement.dataset.theme).toBe('light');
    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument();
  });

  it('navigates between primary views', async () => {
    const user = userEvent.setup();
    renderApp('/');

    const budgetLinks = screen.getAllByRole('link', { name: 'Budget' });
    await user.click(budgetLinks[0]!);
    expect(screen.getByRole('heading', { name: 'Budget & Currency' })).toBeInTheDocument();
  });
});
