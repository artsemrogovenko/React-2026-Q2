import { CharacterCard } from '../components/CharacterCard.tsx';
import { MySpinner } from '../components/Loader.tsx';
import { useUpdateLocation } from '../hooks/hooks.ts';
import { NotFound } from '../pages/NotFound.tsx';
import type { ResultsProps } from './results-types.ts';
import { ResultsContainer } from './ResultsContainer.tsx';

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
