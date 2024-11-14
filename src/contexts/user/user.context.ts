'use client';

import type { UserContextValue } from '@contexts/user/user.types';
import { createContext, useContext } from 'react';

export const UserContext = createContext<UserContextValue>({ user: null });
export const useUser = () => useContext(UserContext);
