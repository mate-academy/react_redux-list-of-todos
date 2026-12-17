import '@fortawesome/fontawesome-free/css/all.css';
import 'bulma/css/bulma.css';
import { useEffect, useState } from 'react';
import { getTodos } from './api';
import { Loader, TodoFilter, TodoList, TodoModal } from './components';
import { setTodos } from './features/todos';
import { useAppDispatch, useAppSelector } from './hooks/redux';

export const App = () => {
  const dispatch = useAppDispatch();
  const currentTodo = useAppSelector(state => state.currentTodo);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    getTodos()
      .then(todos => {
        dispatch(setTodos(todos));
      })
      .finally(() => setIsLoading(false));
  }, [dispatch]);

  return (
    <>
      <div className="section">
        <div className="container">
          <div className="box">
            <h1 className="title">Todos:</h1>

            <div className="block">
              <TodoFilter />
            </div>

            <div className="block">{isLoading ? <Loader /> : <TodoList />}</div>
          </div>
        </div>
      </div>
      {currentTodo && <TodoModal />}
    </>
  );
};
