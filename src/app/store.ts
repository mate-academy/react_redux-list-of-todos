import { combineSlices, configureStore } from '@reduxjs/toolkit';
import { reducer as currentTodoReducer } from '../features/currentTodo';
import { reducer as filterReducer } from '../features/filter';
import { reducer as todosReducer } from '../features/todos';

const rootReducer = combineSlices({
  currentTodo: currentTodoReducer,
  filter: filterReducer,
  todos: todosReducer,
});

export const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
