'use server';

import { authConfig } from '@firebase/server.config';
import { buildServerLogger } from '@shared/logger';
import { tokensToUser } from '@shared/user';
import { getTokens } from 'next-firebase-auth-edge';
import { createSafeActionClient, DEFAULT_SERVER_ERROR_MESSAGE } from 'next-safe-action';
import { cookies, headers } from 'next/headers';
import { z } from 'zod';

export class ActionError extends Error {}

const actionClient = createSafeActionClient({
  handleServerError: (e) => {
    console.error('Action error:', e.message);
    if (e instanceof ActionError) {
      return e.message;
    }

    return DEFAULT_SERVER_ERROR_MESSAGE;
  },
  defineMetadataSchema: () => z.object({ name: z.string() })
}).use(async ({ next, clientInput, metadata }) => {;
  const log = buildServerLogger(`Actions.${metadata.name}`);
  const startTime = performance.now();

  // Here we await the action execution.
  const result = await next();

  const endTime = performance.now();

  log(`Result -> ${result}`);
  log(`Client input -> ${clientInput}`);
  log(`Action execution took ${endTime - startTime}ms`);

  // And then return the result of the awaited action.
  return result;
});

export const authActionClient = actionClient.use(async ({ next }) => {
  const tokens = await getTokens(await cookies(), { ...authConfig, headers: await headers() });
  const serverUser = tokens ? tokensToUser(tokens) : null;

  if (!serverUser || !serverUser.uid) {
    throw new Error('Invalid token or missing user ID.');
  }

  // Call the next middleware
  return next({ ctx: { uid: serverUser.uid } });
});