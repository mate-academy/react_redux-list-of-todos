import React, { useEffect, useState } from 'react';
import { getUser } from '../../api';
import { useAppDispatch } from '../../app/hooks';
import { setCurrentTodo } from '../../features/currentTodo';
import { Todo } from '../../types/Todo';
import { User } from '../../types/User';
import { Loader } from '../Loader';

type Props = {
  todo: Todo;
};

const TodoModalContent: React.FC<Props> = ({ todo }) => {
  const dispatch = useAppDispatch();
  const [user, setUser] = useState<User | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let ignore = false;

    getUser(todo.userId)
      .then(loadedUser => {
        if (!ignore) {
          setUser(loadedUser);
        }
      })
      .catch(() => {
        if (!ignore) {
          setHasError(true);
        }
      });

    return () => {
      ignore = true;
    };
  }, [todo.userId]);

  return (
    <div className="modal is-active" data-cy="modal">
      <div className="modal-background" />

      {!user && !hasError && <Loader />}

      {(user || hasError) && (
        <div className="modal-card">
          <header className="modal-card-head">
            <div
              className="modal-card-title has-text-weight-medium"
              data-cy="modal-header"
            >
              Todo #{todo.id}
            </div>

            <button
              type="button"
              className="delete"
              data-cy="modal-close"
              aria-label="Close todo"
              onClick={() => dispatch(setCurrentTodo(null))}
            />
          </header>

          <div className="modal-card-body">
            <p className="block" data-cy="modal-title">
              {todo.title}
            </p>

            {user && (
              <p className="block" data-cy="modal-user">
                {todo.completed ? (
                  <strong className="has-text-success">Done</strong>
                ) : (
                  <strong className="has-text-danger">Planned</strong>
                )}
                {' by '}
                <a href={`mailto:${user.email}`}>{user.name}</a>
              </p>
            )}

            {hasError && (
              <p className="notification is-danger" role="alert">
                Could not load user details.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const TodoModal: React.FC<Props> = ({ todo }) => (
  <TodoModalContent key={`${todo.id}:${todo.userId}`} todo={todo} />
);
