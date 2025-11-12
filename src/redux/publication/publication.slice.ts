import { createSlice } from '@reduxjs/toolkit';

export type IState = {
  searchText: string;
};

const initialState: IState = {
  searchText: '',
};

const publicationSlice = createSlice({
  name: 'publication',
  initialState,
  reducers: {
    changeSearch: (state, action) => {
      state.searchText = action.payload;
    },
  },
  extraReducers: () => {},
});

export const { changeSearch } = publicationSlice.actions;
export default publicationSlice.reducer;
