import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type Filter = 'all' | 'active' | 'completed';

type InitialState = {
  query: string;
  status: Filter;
};

const initialState: InitialState = {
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
    setStatus: (state, action: PayloadAction<Filter>) => ({
      ...state,
      status: action.payload,
    }),
  },
});

export const { setQuery, setStatus } = filterSlice.actions;
