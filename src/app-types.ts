import type { ApiResponse, Info, Character } from 'rickmortyapi';

export type AppStateType = {
  results: ApiResponse<Info<Character[]>> | null;
  isLoading: boolean;
  error: string | null;
};
