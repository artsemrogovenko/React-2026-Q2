import { CharacterCard } from '../components/CharacterCard';
import { MySpinner } from '../components/Loader';
import { useUpdateLocation } from '../hooks/hooks';
import { NotFound } from '../pages/NotFound';
import type { ResultsProps } from './results-types';
import { ResultsContainer } from './ResultsContainer';

export function ResultsHandler(props: ResultsProps) {
  const { data, loading, error } = props;
  const founded = Array.isArray(data?.results) && data?.results.length > 0;
  const { page } = useUpdateLocation();

  if (error) {
    const hide = page === null;
    return (
      <ResultsContainer>
        <NotFound reason={error} hideButton={hide} />
      </ResultsContainer>
    );
  }
  if (loading)
    return (
      <ResultsContainer style="items-start justify-center">
        <MySpinner />
      </ResultsContainer>
    );
  if (founded)
    return (
      <ResultsContainer style={'h-fit flex-wrap justify-around'}>
        {founded &&
          data.results?.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
      </ResultsContainer>
    );
}
