import { CharacterCard } from '../components/components/CharacterCard';
import type { Character } from 'rickmortyapi';
import { expect, test } from 'vitest';
import { charactersResponse } from './__mock__/charactersData';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { Wrapper } from './__mock__/wrapper';

const characterData: Character = charactersResponse.results?.pop() as Character;

test('Display the name and description of the character', () => {
  render(
    <Wrapper>
      <CharacterCard character={characterData} />
    </Wrapper>
  );

  const characterName = screen.getByText(/Ants in my Eyes Johnson/i);
  const characterSpecies = screen.getByText(/Human/i);

  expect(characterName).toBeInTheDocument();
  expect(characterSpecies).toBeInTheDocument();
});
