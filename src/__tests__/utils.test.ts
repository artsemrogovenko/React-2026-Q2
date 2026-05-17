import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  getPrevQuery,
  setSearchQuery,
  useRequestCharacter,
} from '../api/utils';
import { API_URL, FETCH_ERR_MSG, NOT_FOUND, SUCCESS } from '../constants';
import { renderHook } from '@testing-library/react';
import { act } from 'react';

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

    const { result } = renderHook(() => useRequestCharacter());
    await act(async () => {
      await result.current.requestCharacter('Rick');
    });

    expect(fetch).toHaveBeenCalledWith(API_URL + '?name=Rick');

    expect(result.current).toMatchObject({
      results: {
        data: mockData,
      },
      query: 'Rick',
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
    const { result } = renderHook(() => useRequestCharacter());
    await act(async () => {
      await result.current.requestCharacter('Morty');
    });

    expect(result.current).includes({
      error: 'Bad request - Character not found "Morty"',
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

    const { result } = renderHook(() => useRequestCharacter());
    expect(result.current.error).toBe(null);

    await act(async () => {
      await result.current.requestCharacter('Summer');
    });

    expect(result.current.error).includes('Internal Server Error');
  });

  it('network connection error', async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error('Failed to fetch'));

    const { result } = renderHook(() => useRequestCharacter());
    await act(async () => {
      await result.current.requestCharacter('Beth');
    });

    expect(result.current).includes({
      error: FETCH_ERR_MSG,
      isLoading: false,
    });
  });

  it('unknown error', async () => {
    global.fetch = vi.fn().mockRejectedValue(null);

    const { result } = renderHook(() => useRequestCharacter());
    await act(async () => {
      await result.current.requestCharacter('Beth');
    });

    expect(result.current).includes({
      error: 'Unknown error',
      isLoading: false,
    });
  });

  it('remove spaces before the request and save the state', async () => {
    const mockData = { results: [] };

    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      status: SUCCESS,
      statusText: 'OK',
      json: vi.fn().mockResolvedValue(mockData),
    });

    const { result } = renderHook(() => useRequestCharacter());
    await act(async () => {
      await result.current.requestCharacter('   Jerry   ');
    });

    expect(fetch).toHaveBeenCalledWith(API_URL + '?name=Jerry');
    expect(result.current).includes({
      query: 'Jerry',
      isLoading: false,
    });
  });
});
