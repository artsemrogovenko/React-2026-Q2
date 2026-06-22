import { assert, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  calculatePages,
  ejectEpisodesIds,
  getCharacterDetails,
  requestCharacter,
  showEpisodesNames,
} from '../components/api/utils';
import {
  API_URL,
  FETCH_ERR_MSG,
  KEY_PREV_QUERY,
  NOT_FOUND,
  SUCCESS,
} from '../components/constants.ts';
import { renderHook } from '@testing-library/react';
import { act } from 'react';
import {
  charactersResponse,
  lastPageResponse,
  pageWithSearch,
  secondPageResponse,
} from './__mock__/charactersData';
import type { ApiResponse, Character } from 'rickmortyapi';
import { episodesResponse } from './__mock__/episodeData';
import { useLocalStorage, useRequest } from '../components/hooks/hooks';

const character = charactersResponse.results?.[0] as Character;
const mockCharacter: ApiResponse<Character> = {
  status: SUCCESS,
  data: character,
  statusMessage: '',
};

describe('localStorage utils', () => {
  beforeEach(() => {
    vi.spyOn(Storage.prototype, 'getItem');
    vi.spyOn(Storage.prototype, 'setItem');
    localStorage.clear();
  });

  it('initially there is no request history', () => {
    const { result } = renderHook(() => useLocalStorage(KEY_PREV_QUERY, ''));

    expect(result.current[0]).toBe('');
    expect(localStorage.getItem).toHaveBeenCalledWith(KEY_PREV_QUERY);
  });

  it('checking whether the request was successfully saved', () => {
    localStorage.setItem(KEY_PREV_QUERY, 'Rick');
    const { result } = renderHook(() => useLocalStorage(KEY_PREV_QUERY, ''));
    expect(result.current[0]).toBe('Rick');
  });

  it('old value successfully overwritten', () => {
    const { result } = renderHook(() => useLocalStorage(KEY_PREV_QUERY, ''));
    act(() => {
      result.current[1]('Dark');
    });
    expect(localStorage.setItem).toHaveBeenCalledWith(KEY_PREV_QUERY, 'Dark');
    expect(localStorage.getItem(KEY_PREV_QUERY)).toBe('Dark');
  });
});

describe('requestCharacters', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('successful receipt', async () => {
    const mockData = {
      results: [{ id: 1, name: 'Rick Sanchez' }],
    };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: SUCCESS,
      statusText: 'OK',
      json: vi.fn().mockResolvedValue(mockData),
    });

    const { result } = renderHook(() => useRequest());
    await act(async () => {
      await result.current.requestData(() =>
        requestCharacter({ name: 'Rick' })
      );
    });

    expect(fetch).toHaveBeenCalledWith(API_URL + '?name=Rick');

    expect(result.current).toMatchObject({
      results: {
        data: mockData,
      },
      error: null,
      isLoading: false,
    });
  });

  it('character not found', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: NOT_FOUND,
      statusText: 'Not Found',
      json: vi.fn().mockResolvedValue({
        error: 'Character not found',
      }),
    });
    const { result } = renderHook(() => useRequest());
    await act(async () => {
      await result.current.requestData(() =>
        requestCharacter({ name: 'Morty' })
      );
    });

    expect(result.current).includes({
      error: 'Bad request - Character not found "name=Morty"',
      isLoading: false,
    });
  });

  it('server error', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
      json: vi.fn().mockResolvedValue({}),
    });

    const { result } = renderHook(() => useRequest());

    expect(result.current.error).toBe(null);

    await act(async () => {
      await result.current.requestData(() =>
        requestCharacter({ name: 'Summer' })
      );
    });

    expect(result.current.error).includes('Internal Server Error');
  });

  it('network connection error', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Failed to fetch'));

    const { result } = renderHook(() => useRequest());
    await act(async () => {
      await result.current.requestData(() =>
        requestCharacter({ name: 'Beth' })
      );
    });

    expect(result.current).includes({
      error: FETCH_ERR_MSG,
      isLoading: false,
    });
  });

  it('unknown error', async () => {
    global.fetch = vi.fn().mockRejectedValue(null);

    const { result } = renderHook(() => useRequest());
    await act(async () => {
      await result.current.requestData(() =>
        requestCharacter({ name: 'Beth' })
      );
    });

    expect(result.current).includes({
      error: 'Unknown error',
      isLoading: false,
    });
  });

  it('remove spaces before the request', async () => {
    const mockData = { results: [] };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: SUCCESS,
      statusText: 'OK',
      json: vi.fn().mockResolvedValue(mockData),
    });

    const { result } = renderHook(() => useRequest());
    await act(async () => {
      await result.current.requestData(() =>
        requestCharacter({ name: '   Jerry   ' })
      );
    });

    expect(fetch).toHaveBeenCalledWith(API_URL + '?name=Jerry');
    expect(result.current).includes({
      isLoading: false,
    });
  });
});

describe('Mapper utils', () => {
  test('should get episodes number from url', () => {
    const urlsEpisodes = charactersResponse?.results?.[0].episode;
    const countUrls = urlsEpisodes?.length;
    const numberArray = ejectEpisodesIds(urlsEpisodes as string[]);

    assert.isArray(numberArray);
    expect(countUrls).toBe(numberArray.length);
  });

  test('should join names episodes if array', () => {
    const episodes = episodesResponse;
    const text = showEpisodesNames(episodes);
    const countCommas = text.match(/,/g)?.length as number;

    expect(countCommas).toBe(episodes.length - 1);
    expect(text.length).greaterThan(countCommas);
  });

  test('show name episodes one episode(no array)', () => {
    const episode = episodesResponse[0];
    const text = showEpisodesNames(episode);
    expect(text).not.include(',');
    expect(text.length).toBeGreaterThan(0);
  });
});

describe('pagination utils', () => {
  test('calculate on first page ', () => {
    const firstPageObj = calculatePages(charactersResponse.info);
    expect(firstPageObj.pagePrev).toBe(null);
    expect(firstPageObj.pageNext).toBe(2);
  });
  test('calculate on second page', () => {
    const secondPageObj = calculatePages(secondPageResponse.info);
    expect(secondPageObj.pagePrev).toBe(1);
    expect(secondPageObj.pageNext).toBe(3);
  });
  test('calculate on last page', () => {
    const lastPageObj = calculatePages(lastPageResponse.info);
    expect(lastPageObj.pagePrev).toBe(41);
    expect(lastPageObj.pageNext).toBe(null);
  });
  test('calculate if there is no info', () => {
    const firstPageObj = calculatePages(undefined);
    expect(firstPageObj.pagePrev).toBe(null);
    expect(firstPageObj.pageNext).toBe(null);
  });
  test('calculate page if search param name include', () => {
    const lastPageObj = calculatePages(pageWithSearch.info);
    expect(lastPageObj.pageNext).toBe(21);
    expect(lastPageObj.pagePrev).toBe(null);
  });
});

test('get character by id', async () => {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    status: SUCCESS,
    statusText: 'OK',
    json: vi.fn().mockResolvedValue(mockCharacter),
  });
  const result = await getCharacterDetails(1);
  expect(result).toEqual(mockCharacter);
  expect(fetch).toHaveBeenCalledWith(
    'https://rickandmortyapi.com/api/character/1'
  );
});
