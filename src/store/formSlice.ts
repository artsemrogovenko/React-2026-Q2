import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProfileType } from '../components/types';

interface ProfilesState {
  profiles: ProfileType[];
}

const initialState: ProfilesState = {
  profiles: [],
};

export const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setData: (state, action: PayloadAction<ProfileType>) => {
      state.profiles.push(action.payload);
    },
  },
  selectors: {
    getData: (state) => state.profiles,
  },
});

export const { setData } = formSlice.actions;
export const { getData } = formSlice.selectors;
export default formSlice.reducer;
