'use client';

import type { BackdropContextValue } from '@contexts/backdrop/backdrop.types';
import { createContext, useContext } from 'react';

export const BackdropContext = createContext<Optional<BackdropContextValue>>(undefined);
export const useBackdrop = (): BackdropContextValue => {
  const context = useContext(BackdropContext);
  if (!context) {
    throw new Error('useBackdrop must be used within a BackdropProvider');
  }
  return context;
};
