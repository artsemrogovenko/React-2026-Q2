import { configureStore } from '@reduxjs/toolkit';
import favoritesSlice from './favorites-slice';
import { enableMapSet } from 'immer';

enableMapSet();

export const store = configureStore({
  reducer: { favorites: favoritesSlice },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
