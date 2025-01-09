'use server';

import { joinGroupSchema, newGroupSchema } from '@actions/group/schema';
import { add, exists, update } from '@firebase/firestore/server';
import { FieldValue } from 'firebase-admin/firestore';
import { returnValidationErrors } from 'next-safe-action';
import { revalidateTag } from 'next/cache';
import { authActionClient } from '../safe-action';

export const newGroup = authActionClient
  .metadata({ name: 'NewGroup' })
  .schema(newGroupSchema)
  .action(async ({ parsedInput: { groupName }, ctx: { uid } }) => {
    const groupId = await add('groups', {
      name: groupName,
      owner: uid,
      members: { [uid]: 0 },
    });

    await update('users', uid, { groups: FieldValue.arrayUnion(groupId) });
    revalidateTag(`users:${uid}`);
  });

export const joinGroup = authActionClient
  .metadata({ name: 'JoinGroup' })
  .schema(joinGroupSchema)
  .action(async ({ parsedInput: { groupId }, ctx: { uid } }) => {
    if (!(await exists('groups', groupId)))
      returnValidationErrors(joinGroupSchema, {
        groupId: {
          _errors: ['Group ID does not exist'],
        },
      });

    await update('groups', groupId, { [`members.${uid}`]: 0 });
    revalidateTag(`groups:${groupId}`);

    await update('users', uid, { groups: FieldValue.arrayUnion(groupId) });
    revalidateTag(`users:${uid}`);
  });
