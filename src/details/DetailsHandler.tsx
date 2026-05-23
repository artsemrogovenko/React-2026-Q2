import { NotFound } from '../pages/NotFound';
import { NOT_FOUND_DETAIL } from '../constants.ts';
import { Details } from './Details.tsx';
import { DetailsBlock } from './DetailsBlock.tsx';
import { MySpinner } from '../components/Loader.tsx';
import { useCallback, useEffect, useState } from 'react';
import { getCharacterDetails } from '../api/utils.ts';
import { useUpdateLocation } from '../hooks/hooks.ts';
import type { Character } from 'rickmortyapi';

export function DetailsHandler() {
  const { details } = useUpdateLocation();
  const [isFetchDetails, setIsFetchDetails] = useState<boolean>(false);
  const [character, setCharacter] = useState<Character | null>(null);

  const handleDetails = useCallback(async (): Promise<void> => {
    setIsFetchDetails(true);
    try {
      const detailCharacter = await getCharacterDetails(Number(details));
      setCharacter(detailCharacter);
    } catch {
      setCharacter(null);
    }
    setIsFetchDetails(false);
  }, [details]);

  useEffect(() => {
    if (details) {
      handleDetails();
    }
  }, [details]);

  if (isFetchDetails)
    return (
      <DetailsBlock>
        <MySpinner />
      </DetailsBlock>
    );
  if (character && Object.keys(character).length) {
    return (
      <DetailsBlock>
        <Details character={character} />
      </DetailsBlock>
    );
  }
  return (
    <DetailsBlock>
      <NotFound reason={NOT_FOUND_DETAIL} hideButton={true} />
    </DetailsBlock>
  );
}
