'use client';

import type { FunctionComponent } from 'react';
import { AuthContext } from './auth.context';
import type { AuthProviderProps } from './auth.types';

export const AuthProvider: FunctionComponent<AuthProviderProps> = ({ authUser, children }) => {
  return <AuthContext.Provider value={{ authUser }}>{children}</AuthContext.Provider>;
};
