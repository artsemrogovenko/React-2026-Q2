import { configureStore } from '@reduxjs/toolkit';
import favoritesSlice from './favorites-slice.ts';
import { enableMapSet } from 'immer';
import { rickMortyApi } from '../services/rickMorty.ts';

enableMapSet();

export const store = configureStore({
  reducer: {
    favorites: favoritesSlice,
    [rickMortyApi.reducerPath]: rickMortyApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(rickMortyApi.middleware),
});

export type AppStore = typeof store;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
