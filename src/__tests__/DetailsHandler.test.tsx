import '@testing-library/jest-dom/vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { act } from 'react';
import { vi } from 'vitest';
import * as utils from '../components/api/utils.ts';
import { NOT_FOUND_DETAIL, SUCCESS } from '../components/constants.ts';
import { DetailsHandler } from '../components/details/DetailsHandler';
import { charactersResponse } from './__mock__/charactersData.ts';
import { episodesResponse } from './__mock__/episodeData.ts';
import { RenderWithContext } from './__mock__/wrapper.tsx';
import { configureStore } from '@reduxjs/toolkit';
import { rickMortyApi } from '../components/services/rickMorty.ts';
import favoritesSlice from '../components/store/favorites-slice.ts';
import { getEpisodeDetails } from '../components/api/utils.ts';
import type { Character } from 'rickmortyapi';
import { store } from '../components/store/store.ts';

vi.mock('utils', () => ({
  requestCharacter: vi.fn(),
  getCharacterDetails: vi.fn(),
  getEpisodeDetails: vi.fn(),
}));
const episodesMapper = vi.spyOn(utils, 'showEpisodesNames');

describe('DetailsHandler', () => {
  const character = charactersResponse.results?.[0] as Character;
  let testStore: typeof store;

  beforeEach(() => {
    vi.clearAllMocks();
    testStore = configureStore({
      reducer: {
        favorites: favoritesSlice,
        [rickMortyApi.reducerPath]: rickMortyApi.reducer,
      },
      middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(rickMortyApi.middleware),
    });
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
      <RenderWithContext testStore={testStore} initialEntries={['/?details=1']}>
        <DetailsHandler />
      </RenderWithContext>
    );

    expect(screen.getByTestId('loading-spinner')).toBeInTheDocument();
    expect(screen.queryByTestId('details')).not.toBeInTheDocument();
  });

  test('renders NotFound when character is empty', async () => {
    vi.spyOn(utils, 'getCharacterDetails').mockResolvedValue({} as Character);

    await act(async () => {
      render(
        <RenderWithContext
          basename="/"
          initialEntries={['/?details=1']}
          testStore={testStore}
        >
          <DetailsHandler />
        </RenderWithContext>
      );
    });
    await waitFor(() => {
      expect(
        screen.getByText((content) => {
          return content.includes(NOT_FOUND_DETAIL);
        })
      ).toBeInTheDocument();
      expect(screen.getByText('Close')).toBeInTheDocument();
      expect(screen.queryByTestId('details')).not.toBeInTheDocument();
    });
  });

  test('renders Details, not loading', async () => {
    vi.spyOn(utils, 'getCharacterDetails').mockResolvedValue(character);

    await act(async () => {
      render(
        <RenderWithContext
          testStore={testStore}
          initialEntries={['/?details=1']}
        >
          <DetailsHandler />
        </RenderWithContext>
      );
    });
    await waitFor(() => {
      expect(screen.getByTestId('character-details')).toBeInTheDocument();
      expect(screen.getByText(character.name)).toBeInTheDocument();
      expect(screen.queryByTestId('spinner')).not.toBeInTheDocument();
    });
  });

  test('Show episodes names', async () => {
    const episodesMapper = vi.spyOn(utils, 'showEpisodesNames');

    vi.spyOn(utils, 'requestCharacter').mockResolvedValue({
      data: charactersResponse,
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
          testStore={testStore}
          initialEntries={['/?details=1']}
        >
          <DetailsHandler />
        </RenderWithContext>
      );
    });
    await waitFor(() => {
      expect(episodesMapper).toHaveBeenCalledWith(episodesResponse);
      expect(screen.getByText(/Episodes:/i)).toBeInTheDocument();
    });
    expect(getEpisodeDetails).toHaveBeenCalledTimes(1);
  });

  test('Test refresh buttons', async () => {
    vi.spyOn(utils, 'getCharacterDetails').mockResolvedValue(character);
    vi.spyOn(utils, 'getEpisodeDetails').mockResolvedValue({
      data: episodesResponse,
      status: SUCCESS,
      statusMessage: '',
    });
    await act(async () => {
      render(
        <RenderWithContext
          testStore={testStore}
          initialEntries={['/?details=1']}
        >
          <DetailsHandler />
        </RenderWithContext>
      );
    });
    const episodesIds = utils.ejectEpisodesIds(character.episode);
    const storeIdEpisodes = episodesIds.map((id) => String(id)).join(',');
    const dispatchSpy = vi.spyOn(testStore, 'dispatch');

    await waitFor(() => {
      expect(episodesMapper).toHaveBeenCalledWith(episodesResponse);
      expect(
        screen.getByRole('heading', { name: /Episodes:/i })
      ).toBeInTheDocument();
    });

    const reloadEpisodes = screen.getByRole('button', {
      name: /Refresh episodes/i,
    });
    const reloadDetails = screen.getByRole('button', {
      name: /Refresh Details/i,
    });
    act(() => {
      reloadEpisodes.click();
      reloadDetails.click();
    });
    expect(dispatchSpy).toHaveBeenCalledWith(
      rickMortyApi.util.invalidateTags([
        { type: 'Episodes', id: storeIdEpisodes },
      ])
    );
    expect(dispatchSpy).toHaveBeenCalledWith(
      rickMortyApi.util.invalidateTags([{ type: 'Details', id: character.id }])
    );
    expect(getEpisodeDetails).toHaveBeenCalledTimes(2);
  });
});
