'use client';

import type { UserContextValue } from './user.types';
import { createContext, useContext } from 'react';

export const UserContext = createContext<UserContextValue>({ user: null });
export const useUser = () => {
    const userContext = useContext(UserContext);
    if (!userContext) {
        throw new Error('useUser has to be used within <UserContext.Provider>');
    }
    return userContext;
}
