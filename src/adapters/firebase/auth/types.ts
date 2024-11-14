import type { UserInfo } from 'firebase/auth';
import type { Claims } from 'next-firebase-auth-edge/auth/claims';

export type AuthUser = UserInfo & {
  idToken: string;
  customToken?: string;
  emailVerified: boolean;
  customClaims: Claims;
};
