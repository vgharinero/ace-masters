'use client';

import type { LoadingContextValue } from '@contexts/loading/loading.types';
import { createContext, useContext } from 'react';

export const LoadingContext = createContext<Optional<LoadingContextValue>>(undefined);
export const useLoading = (): LoadingContextValue => {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error('useBackdrop must be used within a BackdropProvider');
  }
  return context;
};
