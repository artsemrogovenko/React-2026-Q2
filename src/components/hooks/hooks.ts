'use client';
import { useCallback, useMemo, useState } from 'react';
import type { ApiResponse } from 'rickmortyapi';
import { APP_ROUTES, FETCH_ERR_MSG } from '../constants.ts';
import type { AppStateType } from '../app-types.ts';
import {
  type TypedUseSelectorHook,
  useDispatch,
  useSelector,
} from 'react-redux';
import type { AppDispatch, RootState } from '../store/store.ts';
import { useSearchParams } from 'next/navigation';
import { useRouter } from '../../i18n/navigation.ts';

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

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
      localStorage.setItem(key, newValue.trim());
    } finally {
      setStoredValue(newValue.trim());
    }
  };

  return [storeValue, setStoreValue] as const;
}
export function useUpdateLocation() {
  const navigate = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(() => {
    if (!searchParams) {
      return { page: null, details: null };
    }
    return {
      page: searchParams.get('page') ?? null,
      details: searchParams.get('details') ?? null,
      name: searchParams.get('name') ?? null,
    };
  }, [searchParams]);

  const updateParam = (param: string, value: string): string => {
    if (!searchParams) return '';
    const copyParams = new URLSearchParams(searchParams);
    copyParams.set(param, value);
    return `?${copyParams.toString()}`;
  };

  const removeParam = (param: string): string => {
    if (!searchParams) return '';
    const copyParams = new URLSearchParams(searchParams);
    copyParams.delete(param);
    return `?${copyParams.toString()}`;
  };

  const deleteDetails = () => {
    navigate.replace(removeParam('details'));
  };

  const resetUrl = () => {
    navigate.replace(APP_ROUTES.home);
  };

  return {
    searchParams,
    updateParam,
    page: params.page,
    details: params.details,
    name: params.name,
    removeParam,
    navigate,
    deleteDetails,
    resetUrl,
  };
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
