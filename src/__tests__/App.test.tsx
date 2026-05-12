import { act, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import App from '../App';
import { getPrevQuery, requestCharacters } from '../api/utils';
import { charactersResponse } from './__mock__/charactersData';
import userEvent from '@testing-library/user-event';
import { ErrorBoundary } from '../components/ErrorBoundary';

vi.mock('../api/utils', () => ({
  getPrevQuery: vi.fn(),
  setSearchQuery: vi.fn(),
  requestCharacters: vi.fn(),
}));

vi.mocked(getPrevQuery).mockReturnValue('gobo');
vi.spyOn(console, 'error').mockImplementation(() => {});

describe('App mocking', () => {
  describe('App initialization', () => {
    const errorMessage = 'Bad request - There is nothing here "gobo"';

    beforeEach(async () => {
      vi.clearAllMocks();
      vi.mocked(getPrevQuery).mockReturnValue('gobo');

      vi.mocked(requestCharacters).mockImplementation(async (_, setState) => {
        setState({
          error: errorMessage,
          isLoading: false,
        });
      });

      await act(async () => {
        render(<App />);
      });
    });

    test('Render search, results, test button', () => {
      const search = screen.getByTestId('character-search-form');
      const results = screen.getByTestId('search-results');
      const testButton = screen.getByRole('button', { name: /Error Button/i });
      expect(search).toBeInTheDocument();
      expect(results).toBeInTheDocument();
      expect(testButton).toBeInTheDocument();
    });

    test('Character missing message', async () => {
      await act(async () => {
        render(<App />);
      });

      await waitFor(() => {
        expect(screen.queryAllByText(errorMessage).length).greaterThanOrEqual(
          1
        );
      });
    });

    test('Query on mounting', () => {
      expect(requestCharacters).toHaveBeenCalledWith('gobo', expect.anything());
    });

    test('Error displayed after mounting', () => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  describe('App interaction', () => {
    beforeEach(async () => {
      vi.clearAllMocks();
      vi.mocked(getPrevQuery).mockReturnValue('');

      vi.mocked(requestCharacters).mockImplementation(
        async (query, setState) => {
          setState({ isLoading: true });
          setState({
            results: {
              data: charactersResponse,
              status: 200,
              statusMessage: 'OK',
            },
            error: null,
            isLoading: false,
            query: query,
          });
        }
      );

      await act(async () => {
        render(
          <ErrorBoundary>
            <App />
          </ErrorBoundary>
        );
      });
    });

    test('Checking the simulated error', async () => {
      const testBtn = screen.getByText('Error Button');
      await userEvent.click(testBtn);

      await waitFor(async () => {
        const resetError = screen.getByTestId('reset-error');
        expect(resetError).toBeInTheDocument();
        await userEvent.click(resetError);
        expect(screen.queryByTestId('reset-error')).not.toBeInTheDocument();
      });
    });
  });

  test('Render data on successful request', async () => {
    vi.mocked(getPrevQuery).mockReturnValue('');
    vi.mocked(requestCharacters).mockImplementation(async (query, setState) => {
      setState({ isLoading: true });
      setState({
        results: {
          data: charactersResponse,
          status: 200,
          statusMessage: 'OK',
        },
        error: null,
        isLoading: false,
        query: query,
      });
    });
    const countCards = Number(charactersResponse.results?.length).valueOf();
    await act(async () => {
      render(<App />);
    });
    expect(screen.getAllByTestId('character-card').length).toBe(countCards);
  });
});
