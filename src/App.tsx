import { useEffect, useState } from 'react';
import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';

import { getTodos } from './api';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { Loader, TodoFilter, TodoList, TodoModal } from './components';
import { setTodos } from './features/todos';

export const App = () => {
  const dispatch = useAppDispatch();
  const currentTodo = useAppSelector(state => state.currentTodo);
  const [loadStatus, setLoadStatus] = useState<'loading' | 'ready' | 'error'>(
    'loading',
  );

  useEffect(() => {
    let ignore = false;

    getTodos()
      .then(todos => {
        if (!ignore) {
          dispatch(setTodos(todos));
          setLoadStatus('ready');
        }
      })
      .catch(() => {
        if (!ignore) {
          setLoadStatus('error');
        }
      });

    return () => {
      ignore = true;
    };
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

            <div className="block">
              {loadStatus === 'loading' && <Loader />}
              {loadStatus === 'ready' && <TodoList />}
              {loadStatus === 'error' && (
                <p className="notification is-danger" role="alert">
                  Unable to load todos.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {currentTodo && <TodoModal key={currentTodo.id} todo={currentTodo} />}
    </>
  );
};
