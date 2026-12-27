import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type StatusFilter = 'all' | 'active' | 'completed';

type FilterState = {
  query: string;
  status: StatusFilter;
};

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
    setStatus: (state, action: PayloadAction<StatusFilter>) => ({
      ...state,
      status: action.payload,
    }),
  },
});

export const { setQuery, setStatus } = filterSlice.actions;
