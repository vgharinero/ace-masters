'use server';

import { authActionClient, limiter } from '@actions/safe-action';
import { exists, set, update } from '@firebase/firestore/server';
import { FieldValue } from 'firebase-admin/firestore';
import { revalidateTag } from 'next/cache';
import { z } from 'zod';
import { newUserSchema, publishMessageSchema, updateNicknameSchema } from './schema';

export const newUser = authActionClient
  .metadata({ name: 'NewUser' })
  .schema(newUserSchema)
  .action(async ({ parsedInput: { user }, ctx: { uid } }) => {
    if (user.id !== uid) throw new Error(`mismatched user id and cookies uid, ${user.id}!=${uid}`);
    if (await exists('users', user.id)) throw new Error('user already exists');

    await set('users', user.id, user);
  });

export const updateNickname = authActionClient
  .metadata({ name: 'UpdateNickname' })
  .schema(updateNicknameSchema)
  .action(async ({ parsedInput: { nickname }, ctx: { uid } }) => {
    await update('users', uid, { nickname });
    revalidateTag(`users:${uid}`);
  });

export const publishMessage = authActionClient
  .metadata({ name: 'PublishMessage' })
  .schema(publishMessageSchema)
  .bindArgsSchemas<[user: z.ZodString]>([z.string()])
  .action(async ({ parsedInput: { content }, bindArgsParsedInputs: [user], ctx: { uid } }) => {
    if (!limiter(uid)) {
      throw new Error('Rate limited');
    }

    const now = new Date();
    const startOfDay = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0));
    const unixTimestamp = Math.floor(startOfDay.getTime() / 1000);
    await update('users', user, { [`messages.${unixTimestamp}`]: FieldValue.arrayUnion({ content, uid }) });
    revalidateTag(`users:${user}`);
  });
