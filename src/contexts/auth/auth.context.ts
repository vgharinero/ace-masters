'use client';

import type { AuthContextValue } from '@ace/contexts/auth/auth.types';
import { createContext, useContext } from 'react';

export const AuthContext = createContext<AuthContextValue>({ authUser: null });
export const useAuth = () => useContext(AuthContext);
