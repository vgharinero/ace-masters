import type { FirestoreUser } from '@firebase/firestore/types';
import type { ReactNode } from 'react';

export type UserContextValue = {
  user: Nullable<FirestoreUser>;
};

export type UserProviderProps = {
  children: ReactNode;
};
