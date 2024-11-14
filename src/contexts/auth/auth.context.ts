'use client';

import type { AuthContextValue } from '@contexts/auth/auth.types';
import { createContext, useContext } from 'react';

export const AuthContext = createContext<AuthContextValue>({ serverUser: null });
export const useAuth = () => useContext(AuthContext);
