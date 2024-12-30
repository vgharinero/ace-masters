'use client';

import { createContext, useContext } from 'react';
import type { UserContextValue } from './user.types';

export const UserContext = createContext<UserContextValue>({ user: null });
export const useUser = () => {
  const userContext = useContext(UserContext);
  if (!userContext) {
    throw new Error('useUser has to be used within <UserContext.Provider>');
  }
  return userContext;
};
