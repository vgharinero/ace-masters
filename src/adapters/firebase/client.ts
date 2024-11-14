'use client';

import { clientConfig } from '@firebase/client.config';
import { getApp, getApps, initializeApp } from 'firebase/app';

export const getFirebaseClientApp = () => {
  if (getApps().length) {
    return getApp();
  }

  const app = initializeApp(clientConfig);

  return app;
};
