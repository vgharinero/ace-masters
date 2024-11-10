import type { UserInfo } from 'firebase/auth';
import type { Claims } from 'next-firebase-auth-edge/auth/claims';
import type { ReactNode } from 'react';

export type AuthUser = UserInfo & {
  idToken: string;
  customToken?: string;
  emailVerified: boolean;
  customClaims: Claims;
};

export type AuthContextValue = {
  authUser: Nullable<AuthUser>;
};

export type AuthProviderProps = AuthContextValue & {
  children: ReactNode;
};
