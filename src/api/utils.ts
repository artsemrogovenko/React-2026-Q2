import { API_URL } from '../constants';
import type {
  CalculatedPages,
  CharacterEpisode,
  InfoCharacter,
} from '../app-types';
import {
  type ApiResponse,
  type Character,
  type CharacterFilter,
  type Info,
} from 'rickmortyapi';

export async function requestCharacter(
  filter?: CharacterFilter
): Promise<ApiResponse<Info<Character[]>>> {
  let params = '';
  if (filter) {
    const queryParams = new URLSearchParams();

    Object.entries(filter).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, String(value).trim());
      }
    });

    params = `?${queryParams}`;
  }

  return await fetch(API_URL + `${params}`).then(async (res) => {
    const value = await res.json();
    if (!res.ok) {
      if (value.error) {
        let entries = params;
        if (filter) {
          entries = Object.entries(filter)
            .reduce((prev, [key, val]) => {
              return (prev += `${key}=${val} `);
            }, '')
            .trim();
        }
        throw new Error(`Bad request - ${value.error} "${entries}"`);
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
  // event.preventDefault();
  event.stopPropagation();
  return event;
}

export const getCharacterDetails = async (id: number): Promise<Character> => {
  return await fetch(API_URL + `${id}`).then(async (res) => {
    const value = await res.json();
    if (!res.ok) {
      if (value.error) {
        throw new Error(`Bad request - ${value.error} "${id}"`);
      } else throw new Error(`Oops ${res.statusText}`);
    }

    return value;
  });
};
export async function getEpisodeDetails<T extends number | number[]>(
  id: T
): Promise<ApiResponse<CharacterEpisode | CharacterEpisode[]>> {
  return await fetch(API_URL.replace('character', 'episode') + `${id}`).then(
    async (res) => {
      const value = await res.json();
      if (!res.ok) {
        if (value.error) {
          throw new Error(`Bad request - ${value.error} "${id}"`);
        } else throw new Error(`Oops ${res.statusText}`);
      }

      return {
        status: res.status,
        statusMessage: res.statusText,
        data: value,
      };
    }
  );
}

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

export function calculatePages(info: InfoCharacter): CalculatedPages {
  const pages: CalculatedPages = { pageNext: null, pagePrev: null };
  const keyword = 'page=';
  const delimiter = '&';
  const getPage = (url: string) => {
    const indexPageNumber = url.indexOf(keyword) + keyword.length;
    const delimiterIndex = url.indexOf(delimiter);
    return delimiterIndex < indexPageNumber
      ? url.slice(indexPageNumber)
      : url.slice(indexPageNumber, url.indexOf(delimiter));
  };
  if (info) {
    const { next, prev } = info;
    if (next !== null) pages.pageNext = Number(getPage(next));
    if (prev !== null) pages.pagePrev = Number(getPage(prev));
  }
  return pages;
}

export function makeCsv(array: Character[]) {
  const data = formatData(array);
  return new Blob([data], { type: 'text/csv;charset=utf-8' });
}

export function formatData(characters: Character[]): string {
  const header = Object.keys(characters[0]).join(';');
  const rows = characters
    .map((character) => Object.values(character).join(';'))
    .join('\n');
  return `${header}\n${rows}`;
}
