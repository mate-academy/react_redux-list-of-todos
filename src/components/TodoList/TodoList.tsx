/* eslint-disable */
import React from 'react';
import { useDispatch } from 'react-redux';

import { useAppSelector } from '../../app/hooks';

import { clearCurrentTodo, setCurrentTodo } from '../../features/currentTodo';

import { Todo } from '../../types/Todo';

export const TodoList: React.FC = () => {
  const dispatch = useDispatch();
  const todos = useAppSelector(state => state.todos);
  const { query, status } = useAppSelector(state => state.filter);
  const currentTodo = useAppSelector(state => state.currentTodo);

  const handleCurrentTodo = (todo: Todo) => {
    todo.id === currentTodo?.id
      ? dispatch(clearCurrentTodo())
      : dispatch(setCurrentTodo(todo));
  };

  const filteredTodos = todos.filter(todo => {
    const matchQuery = todo.title.toLowerCase().includes(query.toLowerCase());
    const matchStatus =
      status === 'all' ||
      (status === 'active' && !todo.completed) ||
      (status === 'completed' && todo.completed);

    return matchQuery && matchStatus;
  });

  if (filteredTodos.length === 0) {
    return (
      <p className="notification is-warning">
        There are no todos matching current filter criteria
      </p>
    );
  }

  return (
    <>
      <table className="table is-narrow is-fullwidth">
        <thead>
          <tr>
            <th>#</th>

            <th>
              <span className="icon">
                <i className="fas fa-check" />
              </span>
            </th>

            <th>Title</th>
            <th> </th>
          </tr>
        </thead>

        <tbody>
          {filteredTodos.map(todo => {
            const isSelected = todo.id === currentTodo?.id;

            return (
              <tr
                key={todo.id}
                data-cy="todo"
                className={isSelected ? 'has-background-info-light' : ''}
              >
                <td className="is-vcentered">{todo.id}</td>
                <td className="is-vcentered">
                  {todo.completed && (
                    <span className="icon" data-cy="iconCompleted">
                      <i className="fas fa-check" />
                    </span>
                  )}
                </td>

                <td className="is-vcentered is-expanded">
                  <p
                    className={
                      todo.completed ? 'has-text-success' : 'has-text-danger'
                    }
                  >
                    {todo.title}
                  </p>
                </td>

                <td className="has-text-right is-vcentered">
                  <button
                    data-cy="selectButton"
                    className="button"
                    type="button"
                    onClick={() => handleCurrentTodo(todo)}
                  >
                    <span className="icon">
                      {isSelected ? (
                        <i className="far fa-eye-slash" />
                      ) : (
                        <i className="far fa-eye"></i>
                      )}
                    </span>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </>
  );
};
