'use client';
import { NotFound } from '../pages/NotFound.tsx';
import { NOT_FOUND_DETAIL } from '../constants.ts';
import { Details } from './Details.tsx';
import { DetailsBlock } from './DetailsBlock.tsx';
import { MySpinner } from '../components/Loader.tsx';
import { useEffect, useState } from 'react';
import { getErrorMessage } from '../api/utils.ts';
import { useUpdateLocation } from '../hooks/hooks.ts';
import type { Character } from 'rickmortyapi';
import { useGetCharacterByIdQuery } from '../services/rickMorty.ts';

export function DetailsHandler() {
  const { details } = useUpdateLocation();
  const [character, setCharacter] = useState<Character | null>(null);
  const { data, isFetching, error } = useGetCharacterByIdQuery(details);

  useEffect(() => {
    setCharacter(data ?? null);
  }, [data]);

  const errorMsg = getErrorMessage(error) ?? NOT_FOUND_DETAIL;
  if (isFetching)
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
      <NotFound reason={errorMsg} hideButton={true} />
    </DetailsBlock>
  );
}
