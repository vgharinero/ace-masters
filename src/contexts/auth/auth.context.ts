'use client';

import type { AuthContextValue } from './auth.types';
import { createContext, useContext } from 'react';

export const AuthContext = createContext<AuthContextValue>({ serverUser: null });
export const useAuth = () => {
    const authContext = useContext(AuthContext);
    if (!authContext) {
        throw new Error('useAuth has to be used within <AuthContext.Provider>');
    }
    return authContext;
}