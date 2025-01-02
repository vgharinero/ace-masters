'use client';

import { newUser } from '@actions/user';
import { ROUTES } from '@constants/paths';
import { getFirebaseClientApp } from '@firebase/client';
import { buildClientLogger } from '@shared/logger';
import { getSharedSource } from '@shared/public';
import { getStringOrUnknown } from '@shared/string';
import type { Auth, AuthProvider } from 'firebase/auth';
import {
  browserPopupRedirectResolver,
  connectAuthEmulator,
  getAuth,
  GoogleAuthProvider,
  inMemoryPersistence,
  useDeviceLanguage as setDeviceLanguage,
  setPersistence,
  signInWithCustomToken,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { getValidCustomToken } from 'next-firebase-auth-edge/next/client';

const log = buildClientLogger('Firebase.Auth.Client');

let authInstance: Nullable<Auth> = null;
const getAuthInstance = () => {
  if (!authInstance) {
    authInstance = getAuth(getFirebaseClientApp());

    // App relies only on server token. We make sure Firebase does not store credentials in the browser.
    // See: https://github.com/awinogrodzki/next-firebase-auth-edge/issues/143
    setPersistence(authInstance, inMemoryPersistence);

    if (process.env.NEXT_PUBLIC_EMULATOR_HOST) {
      // https://stackoverflow.com/questions/73605307/firebase-auth-emulator-fails-intermittently-with-auth-emulator-config-failed
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (authInstance as unknown as any)._canInitEmulator = true;
      connectAuthEmulator(authInstance, process.env.NEXT_PUBLIC_EMULATOR_HOST, {
        disableWarnings: true,
      });
    }
  }

  return authInstance;
};

let provider: Nullable<AuthProvider> = null;
const getProvider = () => {
  if (!provider) {
    provider = getGoogleProvider(getAuthInstance());
  }

  return provider;
};

const getGoogleProvider = (auth: Auth) => {
  const provider = new GoogleAuthProvider();
  provider.addScope('profile');
  provider.addScope('email');
  provider.setCustomParameters({ display: 'popup' });
  setDeviceLanguage(auth);

  return provider;
};

export const loginWithProvider = async () => {
  log('Login with provider');
  const { user } = await signInWithPopup(getAuthInstance(), getProvider(), browserPopupRedirectResolver);
  const token = await user.getIdToken();

  // TODO: review
  const now = new Date().getUTCMinutes();
  const creation = new Date(user.metadata.creationTime ?? '').getUTCMinutes();

  // 1 minute check
  if (now - creation < 1) {
    log('New user');
    const name = getStringOrUnknown(user.displayName);
    const email = getStringOrUnknown(user.email);
    const avatar = user.photoURL ?? getSharedSource('tennis.png');

    await newUser({
      user: {
        id: user.uid,
        fullname: name,
        nickname: name,
        email,
        avatar,
      },
    });
  }

  log('Fetching login route');
  await fetch(ROUTES.LOGIN, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const loginWithCustomToken = async (serverCustomToken: string) => {
  log('Getting custom token');
  const customToken = await getValidCustomToken({
    serverCustomToken,
    refreshTokenUrl: '/api/refresh-token',
  });

  if (!customToken) {
    log('No custom token found', 'error');
    throw new Error('Invalid custom token');
  }
  log(`Got custom token: ${customToken}`);

  await signInWithCustomToken(getAuthInstance(), customToken);
  log('Logged in with custom token');
};

export const logout = async () => {
  log('Logout');
  await signOut(getAuthInstance());

  log('Fetching logout route');
  await fetch(ROUTES.LOGOUT, {
    method: 'GET',
    headers: {},
  });
};
