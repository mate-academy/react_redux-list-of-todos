import React, { useEffect, useState } from 'react';
import classNames from 'classnames';
import { Loader } from '../Loader';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { clearCurrentTodo } from '../../features/currentTodo';
import { getUser } from '../../api';
import { User } from '../../types/User';

export const TodoModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const currentTodo = useAppSelector(state => state.currentTodo);

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!currentTodo) {
      setUser(null);
      setIsLoading(false);

      return;
    }

    let isCancelled = false;

    setIsLoading(true);
    setUser(null);

    getUser(currentTodo.userId)
      .then(loadedUser => {
        if (!isCancelled) {
          setUser(loadedUser);
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [currentTodo]);

  if (!currentTodo) {
    return null;
  }

  const handleClose = () => {
    dispatch(clearCurrentTodo());
  };

  return (
    <div className="modal is-active" data-cy="modal">
      <div className="modal-background" onClick={handleClose} />

      <div className="modal-card">
        <header className="modal-card-head">
          <div
            className="modal-card-title has-text-weight-medium"
            data-cy="modal-header"
          >
            {`Todo #${currentTodo.id}`}
          </div>

          {/* eslint-disable-next-line jsx-a11y/control-has-associated-label */}
          <button
            type="button"
            className="delete"
            data-cy="modal-close"
            onClick={handleClose}
          />
        </header>

        <div className="modal-card-body">
          {isLoading ? (
            <Loader isLoading={isLoading} />
          ) : (
            <>
              <p className="block" data-cy="modal-title">
                {currentTodo.title}
              </p>

              <p className="block" data-cy="modal-user">
                <strong
                  className={classNames({
                    'has-text-danger': !currentTodo.completed,
                    'has-text-success': currentTodo.completed,
                  })}
                >
                  {currentTodo.completed ? 'Done' : 'Planned'}
                </strong>

                {user && (
                  <>
                    {' by '}
                    <a href={`mailto:${user.email}`}>{user.name}</a>
                  </>
                )}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
