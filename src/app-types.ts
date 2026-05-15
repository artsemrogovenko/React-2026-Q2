import type { ApiResponse, Info, Character, Episode } from 'rickmortyapi';

export type AppStateType = {
  results: ApiResponse<Info<Character[]>> | null;
  isLoading: boolean;
  error: string | null;
};

export type CharacterEpisode = Episode & {
  id: number;
  name: string;
  url: string;
  created: string;
};

export type InfoCharacter =
  | {
      count: number;
      pages: number;
      next: string | null;
      prev: string | null;
    }
  | undefined;
