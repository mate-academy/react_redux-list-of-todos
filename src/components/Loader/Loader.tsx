import React from 'react';
import { useAppSelector } from '../../app/hooks';
import './Loader.scss';

interface LoaderProps {
  isLoading?: boolean;
}

export const Loader: React.FC<LoaderProps> = ({ isLoading: propIsLoading }) => {
  const storeIsLoading = useAppSelector(state => state.todos.isLoading);
  const isLoading =
    propIsLoading !== undefined ? propIsLoading : storeIsLoading;

  if (!isLoading) {
    return null;
  }

  return (
    <div className="Loader" data-cy="loader">
      <div className="Loader__content" />
    </div>
  );
};
