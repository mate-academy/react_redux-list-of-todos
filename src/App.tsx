import 'bulma/css/bulma.css';
import '@fortawesome/fontawesome-free/css/all.css';
import { useEffect, useState } from 'react';
import { getTodos } from './api';
import { useAppDispatch, useAppSelector } from './app/hooks';
import { Loader, TodoFilter, TodoList, TodoModal } from './components';
import { setTodos } from './features/todos';

export const App = () => {
  const dispatch = useAppDispatch();
  const currentTodo = useAppSelector(state => state.currentTodo);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let ignore = false;

    getTodos()
      .then(todos => {
        if (!ignore) {
          dispatch(setTodos(todos));
        }
      })
      .catch(() => {
        if (!ignore) {
          setHasError(true);
        }
      })
      .finally(() => {
        if (!ignore) {
          setIsLoading(false);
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
              {isLoading && <Loader />}
              {hasError && (
                <p className="notification is-danger" role="alert">
                  Could not load todos.
                </p>
              )}
              {!isLoading && !hasError && <TodoList />}
            </div>
          </div>
        </div>
      </div>

      {currentTodo && <TodoModal key={currentTodo.id} todo={currentTodo} />}
    </>
  );
};
