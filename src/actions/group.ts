'use server';

import { add, exists, update } from '@firebase/firestore/server';
import { arrayUnion } from 'firebase/firestore';
import { returnValidationErrors } from 'next-safe-action';
import { z } from 'zod';
import { authActionClient } from './safe-action';

export const newGroupSchema = z.object({ groupName: z.string() });

export const newGroup = authActionClient
  .metadata({ name: 'NewGroup' })
  .schema(newGroupSchema)
  .action(async ({ parsedInput: { groupName }, ctx: { uid } }) => {
    const groupId = await add('groups', {
      name: groupName,
      owner: uid,
      members: [uid],
    });
    await update('users', uid, { groups: arrayUnion(groupId) });
  });

export const joinGroupSchema = z.object({ groupId: z.string() });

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
    await update('groups', groupId, { members: arrayUnion(uid) });
    await update('users', uid, { groups: arrayUnion(groupId) });
  });
