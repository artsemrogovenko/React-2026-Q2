import './App.css';
import { useEffect, useState } from 'react';
import { Controls } from './controls/Controls';
import { Results } from './results/Results';
import { FLEX_STYLE_ROUNDED, testError } from './constants';
import { ErrorButton } from './components/ErrorButton';
import { requestCharacter } from './api/utils';
import { Header } from './components/Header';
import { DetailsHandler } from './details/DetailsHandler';
import { charactersResponse } from './__tests__/__mock__/charactersData';
import { useLocalStorage, useRequest } from './hooks/hooks';
import type { Info, Character } from 'rickmortyapi';

function App() {
  const [fall, setFall] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useLocalStorage('previous', '');
  const { results, isLoading, error, requestData } =
    useRequest<Info<Character[]>>();

  useEffect(() => {
    requestData(() => requestCharacter(searchQuery));
  }, [requestCharacter, requestData]);

  useEffect(() => {
    requestData(() => requestCharacter(searchQuery));
  }, [searchQuery, requestCharacter, requestData]);

  const throwError = () => setFall(true);
  const handleSubmit = (query: string) => {
    setSearchQuery(query.trim());
  };

  if (fall) testError();
  const characterView = charactersResponse.results?.[0] ?? null;
  return (
    <div
      className={`${FLEX_STYLE_ROUNDED} flex-col w-full min-w-2xl mx-auto gap-[20px] items-center`}
    >
      <Header />
      <Controls onSubmit={handleSubmit} />
      <div className="flex justify-center w-full gap-x-[20px]">
        <Results
          data={results && results.data}
          error={error}
          loading={isLoading}
        />
        <DetailsHandler character={characterView} isLoading={false} />
      </div>
      <ErrorButton onClick={throwError} />
    </div>
  );
}

export default App;
