'use server';

import { authConfig } from '@firebase/server.config';
import { buildServerLogger } from '@shared/logger';
import { getTokens } from 'next-firebase-auth-edge';
import { cookies, headers } from 'next/headers';

const log = buildServerLogger('Firebase.Auth.Server');

export const getDecodedToken = async () => {
  log('Getting tokens');
  const tokens = await getTokens(await cookies(), { ...authConfig, headers: await headers() });

  if (!tokens) {
    log('No tokens found', 'error');
    throw new Error('Cannot get decoded token of unauthenticated user');
  }

  log('Got decoded token');
  return tokens.decodedToken;
};
