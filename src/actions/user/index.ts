'use server';

import { authActionClient } from '@actions/safe-action';
import { update } from '@firebase/firestore/server';
import { revalidateTag } from 'next/cache';
import { updateNicknameSchema } from './schema';

export const updateNickname = authActionClient
  .metadata({ name: 'UpdateNickname' })
  .schema(updateNicknameSchema)
  .action(async ({ parsedInput: { nickname }, ctx: { uid } }) => {
    await update('users', uid, { nickname });
    revalidateTag(`users:${uid}`);
  });
