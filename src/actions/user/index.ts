'use server';

import { authActionClient, limiter } from '@actions/safe-action';
import { getTournamentState } from '@firebase/firestore/dto';
import { add, exists, getFresh, set, update } from '@firebase/firestore/server';
import { FieldValue } from 'firebase-admin/firestore';
import { revalidateTag } from 'next/cache';
import { z } from 'zod';
import { newUserSchema, publishMessageSchema, reactMessageSchema, saveNotificationsTokenSchema, updateNicknameSchema, voteTournamentSchema } from './schema';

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

export const saveNotificationsToken = authActionClient
  .metadata({ name: 'SaveNotificationsToken' })
  .schema(saveNotificationsTokenSchema)
  .action(async ({ parsedInput: { token }, ctx: { uid } }) => {
    // One token per browser: the same user can get notifications on the phone and on the laptop
    await update('users', uid, { fcmTokens: FieldValue.arrayUnion(token) });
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
        semifinalist1DrawName,
        semifinalist1Nickname,
        semifinalist2DrawName,
        semifinalist2Nickname,
        mostAcesDrawName,
        mostDoubleFaultsDrawName,
      },
      bindArgsParsedInputs: [tid, year],
      ctx: { uid },
    }) => {
      // Votes are only accepted while the draw is out and the tournament has not started yet
      const tournament = await getFresh(`tournaments/${year}/tour`, tid);
      if (!tournament || getTournamentState(tournament) !== 'soon') throw new Error('Voting is closed for this tournament');

      const drawNames = new Set(tournament.players?.map((player) => player.draw_name));
      const picks = [winnerDrawName, finalistDrawName, semifinalist1DrawName, semifinalist2DrawName, mostAcesDrawName, mostDoubleFaultsDrawName].filter(
        (pick) => pick !== undefined,
      );
      if (!picks.every((pick) => drawNames.has(pick))) throw new Error('Votes must reference players in the draw');

      await set(`users/${uid}/votes/${year}/tour`, tid, {
        id: tid,
        winner: { draw_name: winnerDrawName, nickname: winnerNickname },
        finalist: { draw_name: finalistDrawName, nickname: finalistNickname },
        semifinalists: {
          draw_name_1: semifinalist1DrawName,
          nickname_1: semifinalist1Nickname,
          draw_name_2: semifinalist2DrawName,
          nickname_2: semifinalist2Nickname,
        },
        ...(mostAcesDrawName && { most_aces: { draw_name: mostAcesDrawName } }),
        ...(mostDoubleFaultsDrawName && { most_double_faults: { draw_name: mostDoubleFaultsDrawName } }),
      });

      revalidateTag(`users/${uid}/votes/${year}/tour:${tid}`);
    },
  );
