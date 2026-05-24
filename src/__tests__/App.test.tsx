import { act, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, vi } from 'vitest';
import '@testing-library/jest-dom';
import { charactersResponse } from './__mock__/charactersData';
import userEvent from '@testing-library/user-event';
import { KEY_PREV_QUERY, SUCCESS } from '../constants';
import { AppRoutes } from '../routes/AppRoutes';
import type { ApiResponse } from 'rickmortyapi';
import { requestCharacter, stopEvent } from '../api/utils';
import {
  useAppSelector,
  useLocalStorage,
  useRequest,
  useUpdateLocation,
} from '../hooks/hooks';
import { Wrapper } from './__mock__/wrapper';

vi.mock('../hooks/hooks', () => ({
  useRequest: vi.fn(),
  useLocalStorage: vi.fn(),
  useUpdateLocation: vi.fn(),
  useAppDispatch: vi.fn(),
  useAppSelector: vi.fn(),
}));
vi.mock('../api/utils', () => ({
  requestCharacter: vi.fn(),
  stopEvent: vi.fn(),
  calculatePages: vi.fn(),
}));
const getPrevQuery = vi.spyOn(Storage.prototype, 'getItem');
// const setPrevQuery = vi.spyOn(Storage.prototype, 'setItem');

describe('App mocking', async () => {
  const commonMocks = async () => {
    const { stopEvent } = await import('../api/utils');
    const { useRequest, useLocalStorage, useUpdateLocation } = await import(
      '../hooks/hooks'
    );

    vi.mocked(stopEvent).mockImplementation((event) => event);
    vi.mocked(useLocalStorage).mockReturnValue([KEY_PREV_QUERY, vi.fn()]);
    vi.mocked(useUpdateLocation).mockReturnValue({
      page: null,
      details: null,
      updateParam: vi.fn(),
      removeParam: vi.fn(),
      navigate: vi.fn(),
      deleteDetails: vi.fn(),
      searchParams: new URLSearchParams(),
      resetUrl: vi.fn(),
    });
    vi.mocked(useAppSelector).mockReturnValue([]);
    return { useRequest, useLocalStorage, useUpdateLocation };
  };

  afterEach(() => {
    vi.restoreAllMocks();
  });
  describe('App initialization', async () => {
    const errorMessage = 'Bad request - There is nothing here "name=gobo"';

    beforeEach(async () => {
      vi.clearAllMocks();
      vi.mocked(getPrevQuery).mockReturnValue('gobo');
      vi.spyOn(console, 'error').mockImplementation(() => {});

      const { useRequest } = await commonMocks();

      vi.mocked(useRequest).mockReturnValue({
        error: errorMessage,
        isLoading: false,
        requestData: vi.fn(() =>
          Promise.reject(new Error(errorMessage)).catch(() => {})
        ),
        results: null,
      });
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

    //   test('Character missing message', async () => {
    //     await waitFor(() => {
    //       expect(screen.queryAllByText(errorMessage).length).greaterThanOrEqual(
    //         1
    //       );
    //     });
    //   });

    //   test('Query on mounting', async () => {
    //     await waitFor(() => {
    //       expect(requestCharacter).toHaveBeenCalledWith({
    //         name: 'gobo',
    //         page: 1,
    //       });
    //     });
    //   });

    //   test('Error displayed after mounting', () => {
    //     expect(screen.getByText(errorMessage)).toBeInTheDocument();
    //   });
  });

  describe('App interaction', async () => {
    beforeEach(async () => {
      vi.mocked(getPrevQuery).mockReturnValue('gobo');
      vi.spyOn(console, 'error').mockImplementation(() => {});
      vi.mocked(requestCharacter).mockResolvedValue({
        data: charactersResponse,
        status: SUCCESS,
        statusMessage: 'OK',
      });

      vi.mocked(stopEvent).mockImplementation((event) => event);

      vi.mocked(useRequest).mockImplementation(() => {
        return {
          requestData: async (
            handlerData: () => Promise<ApiResponse<unknown>>
          ): Promise<void> => {
            await handlerData();
            return;
          },
          results: {
            data: charactersResponse,
            status: SUCCESS,
            statusMessage: 'OK',
          },
          error: null,
          isLoading: false,
        };
      });
      vi.mocked(useLocalStorage).mockReturnValue(['', vi.fn()]);
      vi.mocked(useUpdateLocation).mockReturnValue({
        page: '1',
        details: null,
        updateParam: vi.fn(),
        removeParam: vi.fn(),
        navigate: vi.fn(),
        deleteDetails: vi.fn(),
        searchParams: new URLSearchParams(),
        resetUrl: vi.fn(),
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
        expect(requestCharacter).toHaveBeenCalledWith({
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
