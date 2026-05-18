import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { act } from 'react';
import { MemoryRouter } from 'react-router';
import { type Character } from 'rickmortyapi';
import { vi } from 'vitest';
import * as utils from '../api/utils.ts';
import { NOT_FOUND_DETAIL, SUCCESS } from '../constants';
import { DetailsHandler } from '../details/DetailsHandler';
import { charactersResponse } from './__mock__/charactersData.ts';
import { episodesResponse } from './__mock__/episodeData.ts';
import { RenderWithContext } from './__mock__/wrapper.tsx';

vi.mock('utils', () => ({
  requestCharacter: vi.fn(),
  getCharacterDetails: vi.fn(),
  getEpisodeDetails: vi.fn(),
}));

describe('DetailsHandler', () => {
  const character = charactersResponse.results?.[0] as Character;
  const mockCharacter = charactersResponse;
  beforeEach(() => {
    vi.clearAllMocks();
  });
  afterEach(() => {
    vi.clearAllMocks();
  });

  test('renders spinner when isLoading', () => {
    vi.spyOn(utils, 'getCharacterDetails').mockImplementation(
      () =>
        new Promise((resolve) => {
          setTimeout(() => resolve(character), 500);
        })
    );
    render(
      <MemoryRouter initialEntries={['/?details=1']}>
        <DetailsHandler />
      </MemoryRouter>
    );

    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
    expect(screen.queryByTestId('details')).not.toBeInTheDocument();
  });

  test('renders NotFound when character is empty', async () => {
    vi.spyOn(utils, 'getCharacterDetails').mockResolvedValue({} as Character);

    await act(async () => {
      render(
        <MemoryRouter initialEntries={['/?details=1']}>
          <DetailsHandler />
        </MemoryRouter>
      );
    });

    expect(
      screen.getByText((content) => {
        return content.includes(NOT_FOUND_DETAIL);
      })
    ).toBeInTheDocument();
    expect(screen.getByText('Close')).toBeInTheDocument();
    expect(screen.queryByTestId('details')).not.toBeInTheDocument();
  });

  test('renders Details, not loading', async () => {
    vi.spyOn(utils, 'getCharacterDetails').mockResolvedValue(character);

    await act(async () => {
      render(
        <RenderWithContext
          initialEntries={['/?details=1']}
          contextValue={{ character: character }}
        >
          <DetailsHandler />
        </RenderWithContext>
      );
    });

    expect(screen.getByTestId('character-details')).toBeInTheDocument();
    expect(screen.getByText(character.name)).toBeInTheDocument();
    expect(screen.queryByTestId('spinner')).not.toBeInTheDocument();
  });

  test('Show episodes names', async () => {
    // const episodesMapper = vi.spyOn(utils, 'showEpisodesNames');

    vi.spyOn(utils, 'requestCharacter').mockResolvedValue({
      data: mockCharacter,
      status: SUCCESS,
      statusMessage: '',
    });
    vi.spyOn(utils, 'getEpisodeDetails').mockResolvedValue({
      data: episodesResponse,
      status: SUCCESS,
      statusMessage: '',
    });
    await act(async () => {
      render(
        <RenderWithContext
          initialEntries={['/?details=1']}
          contextValue={{ character: character }}
        >
          <DetailsHandler />
        </RenderWithContext>
      );
    });
    // expect(episodesMapper).toHaveBeenCalledWith(episodesResponse);
    expect(screen.getByText(/Episodes:/i)).toBeInTheDocument();
  });
});
