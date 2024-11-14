import type { AuthUser } from '@firebase/auth/types';
import type { ReactNode } from 'react';

export type AuthContextValue = {
  serverUser: Nullable<AuthUser>;
};

export type AuthProviderProps = AuthContextValue & {
  children: ReactNode;
};
