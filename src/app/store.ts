import { combineSlices, configureStore } from '@reduxjs/toolkit';
import { currentTodoSlice } from '../features/currentTodo';
import { filterReducer } from '../features/filter';
import { todosSlice } from '../features/todos';

const rootReducer = combineSlices(
  currentTodoSlice,
  { filter: filterReducer },
  todosSlice,
);

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
