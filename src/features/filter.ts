import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Status = 'all' | 'active' | 'completed';

interface FilterState {
  query: string;
  status: Status;
}

const initialState: FilterState = {
  query: '',
  status: 'all',
};

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setQuery: (state, action: PayloadAction<string>) => ({
      ...state,
      query: action.payload,
    }),
    setStatus: (state, action: PayloadAction<Status>) => ({
      ...state,
      status: action.payload,
    }),
    resetFilter: () => initialState,
  },
});

export const { setQuery, setStatus, resetFilter } = filterSlice.actions;
export default filterSlice.reducer;
