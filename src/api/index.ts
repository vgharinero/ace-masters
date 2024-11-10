import { ROUTES } from '@ace/constants/paths';
import { getToken } from '@firebase/app-check';
import { UserCredential } from 'firebase/auth';
import { getAppCheck } from '../firebase/app-check';

export const login = async (token: string) => {
  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
  };

  if (process.env.NEXT_PUBLIC_FIREBASE_APP_CHECK_KEY) {
    const appCheckTokenResponse = await getToken(getAppCheck(), false);

    headers['X-Firebase-AppCheck'] = appCheckTokenResponse.token;
  }

  await fetch(ROUTES.LOGIN, {
    method: 'GET',
    headers,
  });
};

export const loginWithCredential = async (credential: UserCredential) => {
  const idToken = await credential.user.getIdToken();

  await login(idToken);
};

export const logout = async () => {
  const headers: Record<string, string> = {};

  if (process.env.NEXT_PUBLIC_FIREBASE_APP_CHECK_KEY) {
    const appCheckTokenResponse = await getToken(getAppCheck(), false);

    headers['X-Firebase-AppCheck'] = appCheckTokenResponse.token;
  }

  await fetch(ROUTES.LOGOUT, {
    method: 'GET',
    headers,
  });
};

export const checkEmailVerification = async () => {
  const headers: Record<string, string> = {};

  if (process.env.NEXT_PUBLIC_FIREBASE_APP_CHECK_KEY) {
    const appCheckTokenResponse = await getToken(getAppCheck(), false);

    headers['X-Firebase-AppCheck'] = appCheckTokenResponse.token;
  }

  await fetch(ROUTES.CHECK_EMAIL_VERIFICATION, {
    method: 'GET',
    headers,
  });
};
