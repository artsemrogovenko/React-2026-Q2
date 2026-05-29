import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  type ApiResponse,
  type Character,
  type CharacterFilter,
  type Info,
} from 'rickmortyapi';
import {
  getCharacterDetails,
  getEpisodeDetails,
  requestCharacter,
} from '../api/utils';
import type { CharacterEpisode } from '../app-types';

export const rickMortyApi = createApi({
  reducerPath: 'rickMortyApi',
  baseQuery: fetchBaseQuery(),
  endpoints: (builder) => ({
    getCharacters: builder.query<
      ApiResponse<Info<Character[]>>,
      CharacterFilter | undefined
    >({
      queryFn: async (filters: CharacterFilter | undefined) => {
        const response = await requestCharacter(filters);
        return { data: response };
      },
    }),
    getCharacterById: builder.query<Character, string | null>({
      queryFn: async (id: string | null) => {
        const response = await getCharacterDetails(Number(id));

        return { data: response };
      },
    }),
    getEpisodesNames: builder.query<
      ApiResponse<CharacterEpisode | CharacterEpisode[]>,
      number[]
    >({
      queryFn: async (numbers: number[]) => {
        const response = await getEpisodeDetails(numbers);
        return { data: response };
      },
    }),
  }),
});

export const {
  useGetCharactersQuery,
  useGetCharacterByIdQuery,
  useGetEpisodesNamesQuery,
} = rickMortyApi;
