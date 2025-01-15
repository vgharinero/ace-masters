import 'server-only';

import { authConfig } from '@firebase/server.config';
import { buildServerLogger } from '@shared/logger';
import { tokensToUser } from '@shared/user';
import { getTokens } from 'next-firebase-auth-edge';
import { createSafeActionClient, DEFAULT_SERVER_ERROR_MESSAGE } from 'next-safe-action';
import { cookies, headers } from 'next/headers';
import { z } from 'zod';

const actionClient = createSafeActionClient({
  handleServerError: (e) => {
    console.error('Action error:', e.message);

    return DEFAULT_SERVER_ERROR_MESSAGE;
  },
  defineMetadataSchema: () => z.object({ name: z.string() }),
}).use(async ({ next, clientInput, metadata }) => {
  const log = buildServerLogger(`Actions.${metadata.name}`);
  const startTime = performance.now();

  // Here we await the action execution.
  const result = await next();

  const endTime = performance.now();

  log(`Result -> ${JSON.stringify(result)}`);
  log(`Client input -> ${JSON.stringify(clientInput)}`);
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

const rateLimiter = (limit: number, windowMs: number) => {
  const requestCounts = new Map<string, { count: number; timestamp: number }>();

  return (uid: string): boolean => {
    const now = Date.now();
    const record = requestCounts.get(uid);

    if (record) {
      // Reset count if window has passed
      if (now - record.timestamp > windowMs) {
        requestCounts.set(uid, { count: 1, timestamp: now });
        return true;
      }

      // Increment count if within window
      if (record.count < limit) {
        record.count += 1;
        return true;
      }

      // Deny if limit exceeded
      return false;
    }

    // First request for user
    requestCounts.set(uid, { count: 1, timestamp: now });
    return true;
  };
};

export const limiter = rateLimiter(5, 60 * 1000);
