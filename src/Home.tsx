import './App.css';
import { useCallback, useContext, useEffect, useMemo } from 'react';
import { Controls } from './controls/Controls';
import { ResultsHandler } from './results/ResultsHandler';
import { AppContext, DEFAULT_PAGE, KEY_PREV_QUERY } from './constants';
import { calculatePages, requestCharacter } from './api/utils';
import { DetailsHandler } from './details/DetailsHandler';
import { useLocalStorage, useRequest, useUpdateLocation } from './hooks/hooks';
import { type Character, type Info } from 'rickmortyapi';
import { Pagination } from './components/Pagination';

export function Home() {
  const [searchQuery, setSearchQuery] = useLocalStorage(KEY_PREV_QUERY, '');
  const { results, isLoading, error, requestData } =
    useRequest<Info<Character[]>>();

  const context = useContext(AppContext);
  const { page, details } = useUpdateLocation();

  const handleSubmit = useCallback(
    async (query?: string): Promise<void> => {
      const characterName = query?.trim() || undefined;
      if (characterName !== searchQuery) {
        const searchObj = { name: '', page: DEFAULT_PAGE };
        if (query !== undefined) setSearchQuery(query);
        if (page && characterName === searchQuery)
          searchObj.page = Number(page);
        searchObj.name = characterName ?? searchQuery;
        await requestData(() => requestCharacter(searchObj));
      }
    },
    [page, requestData, searchQuery]
  );

  useEffect(() => {
    handleSubmit();
  }, [page]);

  useEffect(() => {
    const info = results?.data.info;
    context?.updatePages(calculatePages(info));
  }, [results?.data.info]);

  const visiblePagination = useMemo(
    () =>
      results?.data !== null &&
      Boolean(results?.data.results?.length) &&
      !error,
    [error, results?.data]
  );

  return (
    <>
      <Controls onSubmit={handleSubmit} />
      <Pagination isVisible={visiblePagination && !isLoading} />
      <div className="flex justify-center w-full gap-x-[20px]">
        <ResultsHandler
          data={results && results.data}
          error={error}
          loading={isLoading}
        />
        {details && <DetailsHandler />}
      </div>
      <Pagination isVisible={visiblePagination && !isLoading} />
    </>
  );
}
