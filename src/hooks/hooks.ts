import { useState, useCallback } from 'react';
import type { ApiResponse } from 'rickmortyapi';
import { FETCH_ERR_MSG } from '../constants';
import type { AppStateType } from '../app-types';

export function useLocalStorage(key: string, initialValue: string) {
  const [storeValue, setStoredValue] = useState(() => {
    try {
      const value = localStorage.getItem(key);
      if (value) {
        return value;
      } else {
        localStorage.setItem(key, initialValue);
        return initialValue;
      }
    } catch {
      return initialValue;
    }
  });

  const setStoreValue = (newValue: string) => {
    try {
      localStorage.setItem(key, newValue);
    } finally {
      setStoredValue(newValue);
    }
  };

  return [storeValue, setStoreValue] as const;
}

export function useRequest<T>() {
  const [state, setState] = useState<AppStateType<ApiResponse<T>>>({
    results: null,
    isLoading: false,
    error: null,
  });

  const updateState = useCallback(
    (values: Partial<AppStateType<ApiResponse<T>>>) => {
      setState((prevState) => ({
        ...prevState,
        ...values,
      }));
    },
    []
  );

  const requestData = useCallback(
    async (handlerData: () => Promise<ApiResponse<T>>): Promise<void> => {
      updateState({ isLoading: true });
      try {
        const data = await handlerData();
        updateState({
          results: data,
          error: null,
        });
      } catch (error) {
        if (error instanceof Error && error.message === 'Failed to fetch') {
          updateState({ error: FETCH_ERR_MSG });
        } else
          updateState({
            error: error instanceof Error ? error.message : 'Unknown error',
          });
      } finally {
        updateState({ isLoading: false });
      }
    },
    [updateState]
  );

  return { ...state, requestData };
}
