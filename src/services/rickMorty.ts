import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  type ApiResponse,
  type Character,
  type CharacterFilter,
  type Info,
} from 'rickmortyapi';
import { requestCharacter } from '../api/utils';

export const rickMortyApi = createApi({
  reducerPath: 'rickMortyApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  endpoints: (builder) => ({
    getCharacters: builder.query<
      ApiResponse<Info<Character[]>> | null,
      CharacterFilter | undefined
    >({
      queryFn: async (filters: CharacterFilter | undefined) => {
        const response = await requestCharacter(filters);
        return { data: response };
      },
    }),
  }),
});

export const { useGetCharactersQuery } = rickMortyApi;
