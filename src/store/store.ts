import { configureStore } from '@reduxjs/toolkit';
import favoritesSlice from './favorites-slice';
import { enableMapSet } from 'immer';
import { rickMortyApi } from '../services/rickMorty';

enableMapSet();

export const store = configureStore({
  reducer: {
    favorites: favoritesSlice,
    [rickMortyApi.reducerPath]: rickMortyApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(rickMortyApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
