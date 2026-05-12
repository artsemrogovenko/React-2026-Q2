import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getPrevQuery, requestCharacters, setSearchQuery } from '../api/utils';

describe('localStorage utils', () => {
  beforeEach(() => {
    vi.spyOn(Storage.prototype, 'getItem');
    vi.spyOn(Storage.prototype, 'setItem');
    localStorage.clear();
  });

  it('initially there is no request history', () => {
    expect(getPrevQuery()).toBe('');
    expect(localStorage.getItem).toHaveBeenCalledWith('previous');
  });

  it('checking whether the request was successfully saved', () => {
    localStorage.setItem('previous', 'Rick');
    expect(getPrevQuery()).toBe('Rick');
  });

  it('old value successfully overwritten', () => {
    setSearchQuery('Dark');
    expect(localStorage.setItem).toHaveBeenCalledWith('previous', 'Dark');
    expect(localStorage.getItem('previous')).toBe('Dark');
  });
});

describe('requestCharacters', () => {
  const setState = vi.fn();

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
      status: 200,
      statusText: 'OK',
      json: vi.fn().mockResolvedValue(mockData),
    });

    await requestCharacters('Rick', setState);

    expect(fetch).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character/?name=Rick'
    );

    expect(setState).toHaveBeenCalledWith({
      isLoading: true,
    });

    expect(setState).toHaveBeenCalledWith({
      results: {
        data: mockData,
        status: 200,
        statusMessage: 'OK',
      },
      error: null,
    });

    expect(setState).toHaveBeenLastCalledWith({
      query: 'Rick',
      isLoading: false,
    });
  });

  it('character not found', async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      statusText: 'Not Found',
      json: vi.fn().mockResolvedValue({
        error: 'Character not found',
      }),
    });

    await requestCharacters('Morty', setState);

    expect(setState).toHaveBeenCalledWith({
      error: 'Bad request - Character not found "Morty"',
    });

    expect(setState).toHaveBeenLastCalledWith({
      query: 'Morty',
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

    await requestCharacters('Summer', setState);

    expect(setState).toHaveBeenCalledWith({
      error: 'Oops Internal Server Error',
    });

    expect(setState).toHaveBeenCalledWith({
      isLoading: false,
    });
  });

  it('network connection error', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Failed to fetch'));

    await requestCharacters('Beth', setState);

    expect(setState).toHaveBeenCalledWith({
      error: 'NO INTERNET CONNECTION',
    });

    expect(setState).toHaveBeenCalledWith({
      isLoading: false,
    });
  });

  it('remove spaces before the request and save the state', async () => {
    const mockData = { results: [] };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: vi.fn().mockResolvedValue(mockData),
    });

    await requestCharacters('   Jerry   ', setState);

    expect(fetch).toHaveBeenCalledWith(
      'https://rickandmortyapi.com/api/character/?name=Jerry'
    );

    expect(setState).toHaveBeenLastCalledWith({
      query: 'Jerry',
      isLoading: false,
    });
  });
});
