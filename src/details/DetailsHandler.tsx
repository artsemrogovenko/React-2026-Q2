import { NotFound } from '../pages/NotFound';
import { AppContext, NOT_FOUND_DETAIL } from '../constants.ts';
import { Details } from './Details.tsx';
import { DetailsBlock } from './DetailsBlock.tsx';
import { MySpinner } from '../components/Loader.tsx';
import { useCallback, useContext, useEffect, useState } from 'react';
import { getCharacterDetails } from '../api/utils.ts';
import { useUpdateLocation } from '../hooks/hooks.ts';

export function DetailsHandler() {
  const { details } = useUpdateLocation();
  const [isFetchDetails, setIsFetchDetails] = useState<boolean>(false);
  const context = useContext(AppContext);
  const character = context?.character;

  const handleDetails = useCallback(async (): Promise<void> => {
    setIsFetchDetails(true);
    try {
      const detailCharacter = await getCharacterDetails(Number(details));
      context?.updateCharacter(detailCharacter);
    } catch  {
      context?.updateCharacter(undefined);
    }
    setIsFetchDetails(false);
  }, []);

  useEffect(() => {
    if (details) {
      handleDetails();
    }
  }, [details]);

  useEffect(() => {
    return () => {
      context?.closeDetails();
    };
  }, []);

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
