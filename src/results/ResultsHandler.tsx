import { useContext } from 'react';
import { CharacterCard } from '../components/CharacterCard';
import { MySpinner } from '../components/Loader';
import { AppContext } from '../constants';
import { useUpdateLocation } from '../hooks/hooks';
import { NotFound } from '../pages/NotFound';
import type { ResultsProps } from './results-types';
import { ResultsContainer } from './ResultsContainer';

export function ResultsHandler(props: ResultsProps) {
  const context = useContext(AppContext);
  const { data, loading, error } = props;
  const founded = Array.isArray(data?.results) && data?.results.length > 0;
  const { page } = useUpdateLocation();
  const rightside = context?.character;

  if (error) {
    const hide = page !== null && page.length > 0;
    return (
      <ResultsContainer>
        <NotFound reason={error} hideButton={hide} />
      </ResultsContainer>
    );
  }
  if (loading)
    return (
      <ResultsContainer>
        <MySpinner />
      </ResultsContainer>
    );
  if (founded)
    return (
      <ResultsContainer
        style={
          rightside ? 'w-[340px] flex-col' : 'h-fit flex-wrap justify-around'
        }
      >
        {founded &&
          data.results?.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
      </ResultsContainer>
    );
}
