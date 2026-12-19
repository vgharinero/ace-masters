'use server';

import { joinGroupSchema, leaderMessageSchema, leaveGroupSchema, newGroupSchema, removeGroupSchema, updateGroupSchema } from '@actions/group/schema';
import { getLeader } from '@firebase/firestore/dto';
import { add, exists, getFresh, remove, update } from '@firebase/firestore/server';
import { FieldValue } from 'firebase-admin/firestore';
import { returnValidationErrors } from 'next-safe-action';
import { z } from 'zod';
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

export const removeGroup = authActionClient
  .metadata({ name: 'RemoveGroup' })
  .schema(removeGroupSchema)
  .action(async ({ parsedInput: { groupId }, ctx: { uid } }) => {
    const group = await getFresh('groups', groupId);
    if (!group)
      returnValidationErrors(removeGroupSchema, {
        groupId: {
          _errors: ['Group ID does not exist'],
        },
      });

    if (group.owner !== uid) throw new Error('Only the group owner can remove it');

    await remove('groups', groupId);
    revalidateTag(`groups:${groupId}`);

    // Detach the group from every member, not only from the owner
    for (const memberId of Object.keys(group.members)) {
      await update('users', memberId, { groups: FieldValue.arrayRemove(groupId) });
      revalidateTag(`users:${memberId}`);
    }
  });

export const leaveGroup = authActionClient
  .metadata({ name: 'LeaveGroup' })
  .schema(leaveGroupSchema)
  .action(async ({ parsedInput: { groupId }, ctx: { uid } }) => {
    const group = await getFresh('groups', groupId);
    if (!group)
      returnValidationErrors(leaveGroupSchema, {
        groupId: {
          _errors: ['Group ID does not exist'],
        },
      });

    // The owner deletes the group instead: leaving would orphan it
    if (group.owner === uid) throw new Error('The group owner cannot leave it');

    // The member's points belong to the group's leaderboard, so they go away with them
    await update('groups', groupId, { [`members.${uid}`]: FieldValue.delete() });
    revalidateTag(`groups:${groupId}`);

    await update('users', uid, { groups: FieldValue.arrayRemove(groupId) });
    revalidateTag(`users:${uid}`);
  });

export const updateGroup = authActionClient
  .metadata({ name: 'UpdateGroup' })
  .schema(updateGroupSchema)
  .bindArgsSchemas<[groupId: z.ZodString]>([z.string()])
  .action(async ({ parsedInput: { groupName }, bindArgsParsedInputs: [groupId], ctx: { uid } }) => {
    const group = await getFresh('groups', groupId);
    if (!group) throw new Error('Group ID does not exist');
    if (group.owner !== uid) throw new Error('Only the group owner can edit it');

    await update('groups', groupId, { name: groupName });
    revalidateTag(`groups:${groupId}`);
  });

export const setLeaderMessage = authActionClient
  .metadata({ name: 'SetLeaderMessage' })
  .schema(leaderMessageSchema)
  .bindArgsSchemas<[groupId: z.ZodString]>([z.string()])
  .action(async ({ parsedInput: { content }, bindArgsParsedInputs: [groupId], ctx: { uid } }) => {
    const group = await getFresh('groups', groupId);
    if (!group) throw new Error('Group ID does not exist');
    if (getLeader(group.members) !== uid) throw new Error('Only the leader of the classification can write the message');

    await update('groups', groupId, { leaderMessage: content ? { uid, content } : FieldValue.delete() });
    revalidateTag(`groups:${groupId}`);
  });
