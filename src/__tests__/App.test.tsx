import '@testing-library/jest-dom';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ApiResponse, Character, Info } from 'rickmortyapi';
import { beforeEach, describe, expect, vi } from 'vitest';
import { requestCharacter } from '../components/api/utils';
import {
  DEFAULT_PAGE,
  KEY_PREV_QUERY,
  SUCCESS,
} from '../components/constants.ts';
import { AppRoutes } from '../routes/AppRoutes';
import {
  rickMortyApi,
  useGetCharactersQuery,
} from '../components/services/rickMorty';
import { store } from '../components/store/store';
import { charactersResponse } from './__mock__/charactersData';
import { Wrapper } from './__mock__/wrapper';

vi.mock('../api/utils', async (importOriginal) => {
  const actual =
    (await importOriginal()) as typeof import('../components/api/utils');
  return {
    ...actual,
    requestCharacter: vi.fn(),
  };
});

vi.mock('../services/rickMorty', async (importOriginal) => {
  const actual =
    (await importOriginal()) as typeof import('../components/services/rickMorty');
  return {
    ...actual,
    useGetCharactersQuery: vi.fn(),
  };
});

const getPrevQuery = vi.spyOn(Storage.prototype, 'getItem');
const mockSearchParams = {
  name: 'rick',
  page: DEFAULT_PAGE,
};
const mockResponse: ApiResponse<Info<Character[]>> = {
  status: SUCCESS,
  data: charactersResponse,
  statusMessage: '',
};

function mockErrorResponse(errorMsg: string) {
  return {
    data: undefined,
    error: {
      status: 'FETCH_ERROR',
      error: errorMsg,
      data: undefined,
    },
    isUninitialized: false,
    isLoading: false,
    isSuccess: false,
    isError: true,
    isFetching: false,
    refetch: vi.fn(),
    status: 'rejected' as const,
  };
}

const mockRefetch = vi.fn();

describe('App mocking', async () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('App initialization', async () => {
    const errorMessage = 'Bad request - There is nothing here "name=gobo"';

    beforeEach(async () => {
      vi.clearAllMocks();
      const { useGetCharactersQuery } = await import(
        '../components/services/rickMorty'
      );

      store.dispatch(rickMortyApi.util.resetApiState());
      vi.mocked(getPrevQuery).mockReturnValue('gobo');
      vi.spyOn(console, 'error').mockImplementation(() => {});
      vi.mocked(requestCharacter).mockRejectedValue(
        Promise.reject(new Error(errorMessage)).catch(() => {})
      );
      vi.mocked(useGetCharactersQuery).mockReturnValue(
        mockErrorResponse(errorMessage)
      );

      await act(async () => {
        render(
          <Wrapper basename="/">
            <AppRoutes />
          </Wrapper>
        );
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
  });

  describe('App interaction', async () => {
    beforeEach(async () => {
      vi.clearAllMocks();
      const { useGetCharactersQuery } = await import(
        '../components/services/rickMorty'
      );
      store.dispatch(rickMortyApi.util.resetApiState());

      vi.mocked(getPrevQuery).mockReturnValue('');
      vi.spyOn(console, 'error').mockImplementation(() => {});
      vi.mocked(requestCharacter).mockResolvedValue(mockResponse);
      vi.mocked(useGetCharactersQuery).mockReturnValue({
        data: mockResponse,
        isFetching: false,
        error: null,
        refetch: mockRefetch,
      });
      await act(async () => {
        render(
          <Wrapper basename="/">
            <AppRoutes />
          </Wrapper>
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
      await waitFor(() => {
        expect(useGetCharactersQuery).toHaveBeenCalledWith({
          name: searchValue,
          page: 1,
        });
      });
    });

    test('Render data on successful request', async () => {
      const countCards = Number(charactersResponse.results?.length).valueOf();

      expect(screen.getAllByTestId('character-card').length).toBe(countCards);
    });
  });
});

describe('Checking general functionality', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });
  beforeEach(async () => {
    vi.clearAllMocks();
    const { useGetCharactersQuery } = await import(
      '../components/services/rickMorty'
    );

    localStorage.setItem(KEY_PREV_QUERY, mockSearchParams.name);
    vi.mocked(requestCharacter).mockResolvedValue(mockResponse);
    store.dispatch(rickMortyApi.util.resetApiState());
    vi.mocked(useGetCharactersQuery).mockReturnValue({
      data: mockResponse,
      isFetching: false,
      error: null,
      refetch: mockRefetch,
    });
    await act(async () => {
      render(
        <Wrapper basename="/">
          <AppRoutes />
        </Wrapper>
      );
    });
  });

  test('test checkboxes and modal', async () => {
    const countCards = Number(mockResponse.data.results?.length).valueOf();

    let checkboxes: HTMLInputElement[] = [];
    await waitFor(() => {
      checkboxes = screen.getAllByTestId('mark-favorite') as HTMLInputElement[];
    });
    expect(checkboxes.every((c) => c.checked)).toBe(false);
    expect(checkboxes.length).toBe(countCards);

    expect(screen.queryByTestId('favorites-modal')).not.toBeInTheDocument();

    await waitFor(() => {
      checkboxes.forEach((c) => c.click());
    });

    expect(screen.queryByTestId('favorites-modal')).toBeInTheDocument();
    const modal = screen.queryByTestId('favorites-modal') as HTMLDivElement;
    expect(modal).toHaveTextContent(`${countCards} items selected`);

    const unselect = screen.getByRole('button', { name: /Unselect all/i });
    act(() => unselect.click());
    expect(modal).not.toBeInTheDocument();
  });

  test('Test refresh button', async () => {
    // const dispatchSpy = vi.spyOn(store, 'dispatch');

    const refreshButtons = screen.getAllByTestId('refresh-page');
    expect(refreshButtons.length).toBeGreaterThan(0);
    await act(async () => {
      refreshButtons[0].click();
    });
    await waitFor(() => {
      // expect(dispatchSpy).toHaveBeenCalledWith(
      //   rickMortyApi.util.invalidateTags([
      //     { type: 'Characters', id: JSON.stringify(mockSearchParams) },
      //   ])
      // );
      expect(useGetCharactersQuery).toHaveBeenCalledTimes(2);
    });
  });
});
