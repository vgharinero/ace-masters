'use server';

import { authActionClient, limiter } from '@actions/safe-action';
import { add, exists, set, update } from '@firebase/firestore/server';
import { revalidateTag } from 'next/cache';
import { z } from 'zod';
import { freezeResultsSchema, newUserSchema, publishMessageSchema, reactMessageSchema, updateNicknameSchema, voteTournamentSchema } from './schema';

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
    revalidateTag(`users:${uid}:nickname`);
  });

export const publishMessage = authActionClient
  .metadata({ name: 'PublishMessage' })
  .schema(publishMessageSchema)
  .bindArgsSchemas<[user: z.ZodString]>([z.string()])
  .action(async ({ parsedInput: { content }, bindArgsParsedInputs: [user], ctx: { uid } }) => {
    // TODO: return interpretable error
    if (!limiter(uid)) {
      throw new Error('Rate limited');
    }

    // TODO: move to shared/date
    const now = new Date();
    const startOfDay = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 0, 0, 0));
    const timestamp = Math.floor(startOfDay.getTime() / 1000);

    await add(`users/${user}/messages`, { uid, content, timestamp });
    revalidateTag(`users/${user}/messages`);
  });

export const reactMessage = authActionClient
  .metadata({ name: 'ReactMessage' })
  .schema(reactMessageSchema)
  .action(async ({ parsedInput: { messageId, reaction }, ctx: { uid } }) => {
    // TODO: return interpretable error
    if (!limiter(uid)) {
      throw new Error('Rate limited');
    }

    await update(`users/${uid}/messages`, messageId, { reaction });
    revalidateTag(`users/${uid}/messages`);
  });

export const voteTournament = authActionClient
  .metadata({ name: 'Vote' })
  .schema(voteTournamentSchema)
  .bindArgsSchemas<[tid: z.ZodString, year: z.ZodNumber]>([z.string(), z.number()])
  .action(
    async ({
      parsedInput: {
        winnerDrawName,
        winnerNickname,
        finalistDrawName,
        finalistNickname,
        semifinalistADrawName,
        semifinalistANickname,
        semifinalistBDrawName,
        semifinalistBNickname,
      },
      bindArgsParsedInputs: [tid, year],
      ctx: { uid },
    }) => {
      await set(`users/${uid}/votes/${year}/tour`, tid, {
        id: tid,
        winner: { draw_name: winnerDrawName, nickname: winnerNickname },
        finalist: { draw_name: finalistDrawName, nickname: finalistNickname },
        semifinalists: [
          { draw_name: semifinalistADrawName, nickname: semifinalistANickname },
          { draw_name: semifinalistBDrawName, nickname: semifinalistBNickname },
        ],
      });

      revalidateTag(`users/${uid}/votes/${year}/tour:${tid}`);
    },
  );

export const freezeResults = authActionClient
  .metadata({ name: 'FreezeResults' })
  .schema(freezeResultsSchema)
  .action(async ({ parsedInput: { tid, year, votes }, ctx: { uid } }) => {
    if (!votes.winner.draw_name) {
      await set(`users/${uid}/votes/${year}/tour`, tid, { ...votes });
    } else {
      await update(`users/${uid}/votes/${year}/tour`, tid, { ...votes });
    }

    revalidateTag(`users/${uid}/votes/${year}/tour:${tid}`);
  });
