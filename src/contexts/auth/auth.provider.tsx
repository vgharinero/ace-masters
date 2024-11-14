'use client';

import type { FunctionComponent } from 'react';
import { AuthContext } from './auth.context';
import type { AuthProviderProps } from './auth.types';

export const AuthProvider: FunctionComponent<AuthProviderProps> = ({ serverUser, children }) => {
  return <AuthContext.Provider value={{ serverUser }}>{children}</AuthContext.Provider>;
};
