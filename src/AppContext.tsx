import { useCallback, useState } from 'react';
import type {
  AppContextType,
  AppProviderProps,
  CalculatedPages,
} from './app-types';
import { APP_ROUTES, AppContext, DARK, DEFAULT_PAGE, WHITE } from './constants';
import { useNavigate } from 'react-router';
import { useUpdateLocation } from './hooks/hooks';

export function AppProvider(props: AppProviderProps) {
  const navigate = useNavigate();

  const [query, setQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(DEFAULT_PAGE);
  const [pages, setPages] = useState<CalculatedPages>({
    pageNext: null,
    pagePrev: null,
  });
  const [isDefaultTheme, setIsDefaultTheme] = useState<boolean>(true);
  const [currentTheme, setCurrentTheme] = useState<string>(WHITE);
  const { deleteDetails } = useUpdateLocation();

  const closeDetails = useCallback(() => {
    deleteDetails();
  }, []);
  const updateCurrentPage = useCallback((value: number) => {
    setCurrentPage(value);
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
    setCurrentTheme(() => (isDefaultTheme ? WHITE : DARK));
  }, []);
  const values: AppContextType = {
    currentPage,
    updateCurrentPage,
    currentTheme,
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
