import { act, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import App from '../App';
import { getPrevQuery, useRequestCharacter } from '../api/utils';
import { charactersResponse } from './__mock__/charactersData';
import userEvent from '@testing-library/user-event';
import { ErrorBoundary } from '../components/ErrorBoundary';
import { SUCCESS } from '../constants';

vi.mock('../api/utils', () => ({
  getPrevQuery: vi.fn(),
  setSearchQuery: vi.fn(),
  useRequestCharacter: vi.fn(),
}));

vi.mocked(getPrevQuery).mockReturnValue('gobo');
vi.spyOn(console, 'error').mockImplementation(() => {});

describe('App mocking', () => {
  const mockRequestCharacter = vi.fn();

  beforeEach(async () => {
    vi.clearAllMocks();
  });
  afterAll(async () => {
    vi.resetAllMocks();
  });

  describe('App initialization', () => {
    const errorMessage = 'Bad request - There is nothing here "gobo"';

    beforeEach(async () => {
      vi.clearAllMocks();
      vi.mocked(getPrevQuery).mockReturnValue('gobo');

      vi.mocked(useRequestCharacter).mockImplementation(() => {
        return {
          error: errorMessage,
          isLoading: false,
          requestCharacter: mockRequestCharacter,
          results: null,
        };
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
      await waitFor(() => {
        expect(screen.queryAllByText(errorMessage).length).greaterThanOrEqual(
          1
        );
      });
    });

    test('Query on mounting', () => {
      expect(mockRequestCharacter).toHaveBeenCalledWith('gobo');
    });

    test('Error displayed after mounting', () => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });

  describe('App interaction', async () => {
    beforeEach(async () => {
      vi.clearAllMocks();
      vi.mocked(getPrevQuery).mockReturnValue('');

      vi.mocked(useRequestCharacter).mockImplementation(() => {
        return {
          results: {
            data: charactersResponse,
            status: SUCCESS,
            statusMessage: 'OK',
          },
          error: null,
          isLoading: false,
          query: '',
          requestCharacter: mockRequestCharacter,
        };
      });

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
      expect(testBtn).not.toBeInTheDocument();

      const resetError = screen.getByTestId('reset-error');
      expect(resetError).toBeInTheDocument();

      await userEvent.click(resetError);
      expect(resetError).not.toBeInTheDocument();
    });

    test('Update query by input search', async () => {
      const searchValue = 'test-value';
      const input = screen.getByTestId('character-search-input');
      expect(input).toHaveValue('');

      await userEvent.type(input, searchValue);
      await userEvent.keyboard('[Enter]');

      expect(input).toHaveValue(searchValue);
      expect(mockRequestCharacter).toHaveBeenCalledWith(searchValue);
    });

    test('Render data on successful request', async () => {
      const countCards = Number(charactersResponse.results?.length).valueOf();

      expect(screen.getAllByTestId('character-card').length).toBe(countCards);
    });
  });
});
