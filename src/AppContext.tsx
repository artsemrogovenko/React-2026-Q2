import { useCallback, useState } from 'react';
import type {
  AppContextType,
  AppProviderProps,
  CalculatedPages,
} from './app-types';
import type { Character } from 'rickmortyapi';
import { APP_ROUTES, AppContext, DEFAULT_PAGE } from './constants';
import { useNavigate } from 'react-router';
import { useUpdateLocation } from './hooks/hooks';

export function AppProvider(props: AppProviderProps) {
  const navigate = useNavigate();

  const [query, setQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(DEFAULT_PAGE);
  const [character, setCharacter] = useState<Character | undefined>(undefined);
  const [pages, setPages] = useState<CalculatedPages>({
    pageNext: null,
    pagePrev: null,
  });
  const [isDefaultTheme, setIsDefaultTheme] = useState<boolean>(true);
  const { deleteDetails } = useUpdateLocation();

  const closeDetails = useCallback(() => {
    // setCharacter(undefined);
    deleteDetails();
  }, []);
  const updateCurrentPage = useCallback((value: number) => {
    setCurrentPage(value);
  }, []);
  const updateCharacter = useCallback((value: Character | undefined) => {
    setCharacter(value);
  }, []);
  const updatePages = useCallback((value: CalculatedPages) => {
    setPages((prev) => ({ ...prev, ...value }));
  }, []);
  const resetUrl = useCallback(() => {
    navigate(APP_ROUTES.home, { replace: true });
  }, [navigate]);
  const updateQuery = useCallback((value: string) => {
    setQuery(value);
  }, []);
  const toggleTheme = useCallback(() => {
    setIsDefaultTheme((prev) => !prev);
  }, []);
  const values: AppContextType = {
    currentPage,
    updateCurrentPage,
    character,
    updateCharacter,
    closeDetails,
    pages,
    updatePages,
    resetUrl,
    query,
    updateQuery,
    toggleTheme,
    isDefaultTheme,
  };
  return (
    <AppContext.Provider value={values}>{props.children}</AppContext.Provider>
  );
}
