import { UserSchema, VotesSchema } from '@firebase/firestore/dto';
import { z } from 'zod';

export const newUserSchema = z.object({ user: UserSchema });

export const updateNicknameSchema = z.object({ nickname: z.string() });

export const publishMessageSchema = z.object({ content: z.string() });

export const reactMessageSchema = z.object({ messageId: z.string(), reaction: z.string() });

export const freezeResultsSchema = z.object({ tid: z.string(), year: z.number(), votes: VotesSchema });
