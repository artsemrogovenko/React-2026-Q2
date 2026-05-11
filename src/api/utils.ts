import { useCallback, useState } from 'react';
import { FETCH_ERR_MSG } from '../constants';
import type { AppStateType } from '../app-types';

export const getPrevQuery = (): string => {
  const stored = localStorage.getItem('previous');
  return stored ? stored : '';
};

export const setSearchQuery = (text: string): void => {
  localStorage.setItem('previous', text.trim());
};

export function useRequestCharacter() {
  const [state, setState] = useState<AppStateType>({
    results: null,
    isLoading: false,
    error: null,
  });

  const requestCharacter = useCallback(async (query: string): Promise<void> => {
    setState((prevState: AppStateType) => ({
      ...prevState,
      isLoading: true,
    }));
    try {
      await fetch(
        `https://rickandmortyapi.com/api/character/?name=${query.trim()}`
      ).then(async (res) => {
        const value = await res.json();
        if (!res.ok) {
          if (value.error) {
            throw new Error(`Bad request - ${value.error} "${query.trim()}"`);
          } else throw new Error(`Oops ${res.statusText}`);
        }

        setState((prevState: AppStateType) => ({
          ...prevState,
          results: {
            data: value,
            status: res.status,
            statusMessage: res.statusText,
          },
          error: null,
        }));
      });
    } catch (error) {
      if (error instanceof Error && error.message === 'Failed to fetch') {
        setState((prevState: AppStateType) => ({
          ...prevState,
          error: FETCH_ERR_MSG,
        }));
      } else {
        setState((prevState: AppStateType) => ({
          ...prevState,
          error: error instanceof Error ? error.message : 'Unknown error',
        }));
      }
    } finally {
      setState((prevState: AppStateType) => ({
        ...prevState,
        query: query.trim(),
        isLoading: false,
      }));
    }
  }, []);
  return { ...state, requestCharacter };
}
