import { API_URL } from '../constants';
import type { CharacterEpisode } from '../app-types';
import {
  getCharacter,
  type ApiResponse,
  type Character,
  type Info,
} from 'rickmortyapi';

export async function requestCharacter(
  query: string
): Promise<ApiResponse<Info<Character[]>>> {
  return await fetch(API_URL + `?name=${query.trim()}`).then(async (res) => {
    const value = await res.json();
    if (!res.ok) {
      if (value.error) {
        throw new Error(`Bad request - ${value.error} "${query.trim()}"`);
      } else throw new Error(`Oops ${res.statusText}`);
    }

    return {
      data: value,
      status: res.status,
      statusMessage: res.statusText,
    };
  });
}

export function stopEvent<T extends Event | React.SyntheticEvent>(event: T): T {
  event.preventDefault();
  event.stopPropagation();
  return event;
}

export const getCharacterDetails = async (
  id: number
): Promise<Character | undefined> => {
  const result = await getCharacter(id);
  return result.data;
};

export function ejectEpisodesIds(data: string[]): number[] {
  return [...data].map((episodeUrl) => {
    const indexSlash = episodeUrl.lastIndexOf('/');
    return Number(episodeUrl.slice(indexSlash + 1));
  });
}

export function showEpisodesNames(
  data: CharacterEpisode | CharacterEpisode[]
): string {
  if (Array.isArray(data)) {
    return [...data]
      .map((n) => {
        return n.name;
      })
      .join(', ');
  }
  return data.name;
}
