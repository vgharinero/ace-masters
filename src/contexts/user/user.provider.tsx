'use client';

import { useAuth } from '@contexts/auth';
import { loginWithCustomToken } from '@firebase/auth/client';
import { observe } from '@firebase/firestore/client';
import type { FirestoreUser } from '@firebase/firestore/types';
import { buildClientLogger } from '@shared/logger';
import type { Unsubscribe } from 'firebase/auth';
import { useEffect, useRef, useState, type FunctionComponent } from 'react';
import { UserContext } from './user.context';
import type { UserProviderProps } from './user.types';

const log = buildClientLogger('Contexts.User.Provider');

export const UserProvider: FunctionComponent<UserProviderProps> = ({ children }) => {
  const { serverUser } = useAuth();
  const [user, setUser] = useState<Nullable<FirestoreUser>>(null);
  const unsubscribe = useRef<Nullable<Unsubscribe>>(null);

  useEffect(() => {
    if (!serverUser) {
      log('User is not logged');
      unsubscribe.current?.();
      unsubscribe.current = null;
      return;
    }

    const observeUser = async () => {
      if (!serverUser.customToken) {
        log('Custom token not present', 'warn');
        setUser(null);
        return;
      }

      await loginWithCustomToken(serverUser.customToken);

      unsubscribe.current?.();
      unsubscribe.current = observe('users', serverUser.uid, (user) => setUser(user ?? null));
    };

    observeUser();
    return () => {
      unsubscribe.current?.();
      unsubscribe.current = null;
    };
  }, [serverUser]);

  return <UserContext.Provider value={{ user }}>{children}</UserContext.Provider>;
};
