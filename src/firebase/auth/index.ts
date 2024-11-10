'use client';

import type { Auth, AuthProvider, UserCredential } from 'firebase/auth';
import {
  browserPopupRedirectResolver,
  GoogleAuthProvider,
  useDeviceLanguage as setDeviceLanguage,
  signInWithPopup,
} from 'firebase/auth';

export const getGoogleProvider = (auth: Auth) => {
  const provider = new GoogleAuthProvider();
  provider.addScope('profile');
  provider.addScope('email');
  provider.setCustomParameters({ display: 'popup' });
  setDeviceLanguage(auth);

  return provider;
};

export const loginWithProvider = async (auth: Auth, provider: AuthProvider): Promise<UserCredential> => {
  const result = await signInWithPopup(auth, provider, browserPopupRedirectResolver);

  return result;
};
