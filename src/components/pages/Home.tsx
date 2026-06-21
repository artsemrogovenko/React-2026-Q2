import '../App.css';
import { useCallback, useContext, useEffect, useMemo } from 'react';
import { Controls } from '../controls/Controls.tsx';
import { ResultsHandler } from '../results/ResultsHandler.tsx';
import {
  AppContext,
  DEFAULT_PAGE,
  KEY_PREV_PAGE,
  KEY_PREV_QUERY,
} from '../constants.ts';
import { calculatePages, getErrorMessage, stopEvent } from '../api/utils.ts';
import { DetailsHandler } from '../details/DetailsHandler.tsx';
import { useLocalStorage, useUpdateLocation } from '../hooks/hooks.ts';
import { Pagination } from '../components/Pagination.tsx';
import { useGetCharactersQuery } from '../services/rickMorty.ts';

export function Home() {
  const [searchQuery, setSearchQuery] = useLocalStorage(KEY_PREV_QUERY, '');
  const [prevPage, setPrevPage] = useLocalStorage(
    KEY_PREV_PAGE,
    DEFAULT_PAGE.toString()
  );

  const context = useContext(AppContext);
  const { page, details, updateParam, navigate, searchParams, deleteDetails } =
    useUpdateLocation();
  const {
    data: results,
    isFetching,
    error,
  } = useGetCharactersQuery({ name: searchQuery, page: Number(prevPage) });

  const handleSubmit = useCallback(
    async (query?: string): Promise<void> => {
      const searchObj = { name: '', page: DEFAULT_PAGE };
      if (query !== undefined) setSearchQuery(query);
      searchObj.page = page
        ? Number(page)
        : Number(prevPage)
          ? Number(prevPage)
          : DEFAULT_PAGE;
      searchObj.name = query ?? searchQuery;
      setPrevPage(searchObj.page.toString());
    },
    [page, searchQuery]
  );

  useEffect(() => {
    handleSubmit();
  }, [searchParams]);

  useEffect(() => {
    if (!page && !prevPage)
      navigate.replace(updateParam('page', DEFAULT_PAGE.toString()));
  }, []);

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
  const errorMsg = getErrorMessage(error);
  return (
    <>
      <div
        className='div className="flex justify-center w-full'
        onClick={handleClick}
      >
        <Controls onSubmit={handleSubmit} />
        {!isFetching ? (
          <Pagination
            isVisible={visiblePagination && !isFetching}
            searchParams={{ name: searchQuery, page: Number(prevPage) }}
          />
        ) : (
          <div className={`h-[62px] m-[8px] bg-[${context?.currentTheme}]`} />
        )}
        <div className="flex justify-center w-full gap-x-[20px]">
          <ResultsHandler
            data={results ? results.data : null}
            error={errorMsg}
            loading={isFetching}
          />
          {details && <DetailsHandler />}
        </div>
      </div>
      <Pagination
        isVisible={visiblePagination && !isFetching}
        searchParams={{ name: searchQuery, page: Number(prevPage) }}
      />
    </>
  );
}
