import type { Episode } from 'rickmortyapi';

export type AppStateType<T> = {
  results: T | null;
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

export type RequestType<T> = {
  data: T | null;
  status: number;
  statusMessage: string;
};
