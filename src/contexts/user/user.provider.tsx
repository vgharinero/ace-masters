'use client';

import { useAuth } from '@contexts/auth';
import { loginWithCustomToken } from '@firebase/auth/client';
import { observe } from '@firebase/firestore/client';
import { buildClientLogger } from '@shared/logger';
import { useEffect, useState, type FunctionComponent } from 'react';
import { UserContext } from './user.context';
import type { UserProviderProps } from './user.types';
import type { FirestoreUser } from '@firebase/firestore/types';

const log = buildClientLogger('Contexts.User.Provider');

export const UserProvider: FunctionComponent<UserProviderProps> = ({ children }) => {
  const { serverUser: authUser } = useAuth();

  const [user, setUser] = useState<Nullable<FirestoreUser>>(null);
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    if (authUser?.customToken && !logged) {
      log('Loggin in with custom token');
      loginWithCustomToken(authUser.customToken).then(() => setLogged(true));
    }
  }, [authUser, logged]);

  useEffect(() => {
    if (!authUser?.customToken) {
      log('Custom token not present', 'warn');
      return;
    }

    if (!logged) {
      log('Not logged with custom token yet', 'warn');
      return;
    }

    const unsubscribe = observe('users', authUser.uid, (user) => setUser(user ?? null));
    return () => unsubscribe();
  }, [authUser, logged]);

  return <UserContext.Provider value={{ user }}>{children}</UserContext.Provider>;
};
