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
} from '../api/utils.ts';
import type { CharacterEpisode } from '../app-types.ts';

const TTL = Number(process.env.VITE_TTL) || 60;

export const rickMortyApi = createApi({
  reducerPath: 'rickMortyApi',
  baseQuery: fetchBaseQuery(),
  keepUnusedDataFor: TTL,
  tagTypes: ['Characters', 'Details', 'Episodes'],
  endpoints: (builder) => ({
    getCharacters: builder.query<
      ApiResponse<Info<Character[]>>,
      CharacterFilter | undefined
    >({
      queryFn: async (filters: CharacterFilter | undefined) => {
        const response = await requestCharacter(filters);
        return { data: response };
      },
      providesTags: (_result, _error, arg) => [
        { type: 'Characters', id: JSON.stringify(arg) },
        'Characters',
      ],
    }),
    getCharacterById: builder.query<Character, string | null>({
      queryFn: async (id: string | null) => {
        const response = await getCharacterDetails(Number(id));

        return { data: response };
      },
      providesTags: (_result, _error, arg) =>
        arg ? [{ type: 'Details', id: arg }, 'Details'] : ['Details'],
    }),
    getEpisodesNames: builder.query<
      ApiResponse<CharacterEpisode | CharacterEpisode[]>,
      number[]
    >({
      queryFn: async (numbers: number[]) => {
        const response = await getEpisodeDetails(numbers);
        return { data: response };
      },
      providesTags: (_result, _error, arg) =>
        arg
          ? [
              {
                type: 'Episodes',
                id: arg.map((id) => String(id)).join(','),
              },
              'Episodes',
            ]
          : ['Episodes'],
    }),
  }),
});

export const {
  useGetCharactersQuery,
  useGetCharacterByIdQuery,
  useGetEpisodesNamesQuery,
} = rickMortyApi;
