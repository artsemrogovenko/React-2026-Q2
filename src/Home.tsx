import './App.css';
import { useCallback, useContext, useEffect, useMemo } from 'react';
import { Controls } from './controls/Controls';
import { ResultsHandler } from './results/ResultsHandler';
import {
  AppContext,
  DEFAULT_PAGE,
  KEY_PREV_PAGE,
  KEY_PREV_QUERY,
} from './constants';
import { calculatePages, requestCharacter, stopEvent } from './api/utils';
import { DetailsHandler } from './details/DetailsHandler';
import { useLocalStorage, useRequest, useUpdateLocation } from './hooks/hooks';
import { type Character, type Info } from 'rickmortyapi';
import { Pagination } from './components/Pagination';

export function Home() {
  const [searchQuery, setSearchQuery] = useLocalStorage(KEY_PREV_QUERY, '');
  const [prevPage, setPrevPage] = useLocalStorage(
    KEY_PREV_PAGE,
    DEFAULT_PAGE.toString()
  );
  const { results, isLoading, error, requestData } =
    useRequest<Info<Character[]>>();

  const context = useContext(AppContext);
  const { page, details, updateParam, navigate, searchParams, deleteDetails } =
    useUpdateLocation();

  const handleSubmit = useCallback(
    async (query?: string): Promise<void> => {
      const searchObj = { name: '', page: DEFAULT_PAGE };
      if (query !== undefined) setSearchQuery(query);
      searchObj.page = page ? Number(page) : Number(prevPage);
      searchObj.name = query ?? searchQuery;
      await requestData(() => {
        return new Promise((resolve) => {
          setTimeout(() => {
            resolve(requestCharacter(searchObj));
          }, 200);
        });
      });
      setPrevPage(searchObj.page.toString());
    },
    [page, searchQuery]
  );

  useEffect(() => {
    if (!page) navigate(updateParam('page', DEFAULT_PAGE.toString()));
    handleSubmit();
  }, [page, searchParams]);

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

  const handleClick = (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    stopEvent(event);
    deleteDetails();
  };

  return (
    <>
      <div
        className='div className="flex justify-center w-full'
        onClick={handleClick}
      >
        <Controls onSubmit={handleSubmit} />
        {!isLoading ? (
          <Pagination isVisible={visiblePagination && !isLoading} />
        ) : (
          <div className="h-[62px] m-[8px] bg-white" />
        )}
        <div className="flex justify-center w-full gap-x-[20px]">
          <ResultsHandler
            data={results && results.data}
            error={error}
            loading={isLoading}
          />
          {details && <DetailsHandler />}
        </div>
      </div>
      <Pagination isVisible={visiblePagination && !isLoading} />
    </>
  );
}
