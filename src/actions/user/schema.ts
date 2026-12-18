import { UserSchema } from '@firebase/firestore/dto';
import { z } from 'zod';

export const newUserSchema = z.object({ user: UserSchema });

export const updateNicknameSchema = z.object({ nickname: z.string() });

export const publishMessageSchema = z.object({ content: z.string() });

export const reactMessageSchema = z.object({ messageId: z.string(), reaction: z.string() });

export const voteTournamentSchema = z.object({
  winnerDrawName: z.string(),
  winnerNickname: z.string().optional(),
  finalistDrawName: z.string(),
  finalistNickname: z.string().optional(),
  semifinalist1DrawName: z.string(),
  semifinalist1Nickname: z.string().optional(),
  semifinalist2DrawName: z.string(),
  semifinalist2Nickname: z.string().optional(),
  mostAcesDrawName: z.string().optional(),
  mostDoubleFaultsDrawName: z.string().optional(),
});

export const saveNotificationsTokenSchema = z.object({
  token: z.string().min(1),
});
