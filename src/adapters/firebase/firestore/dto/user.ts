import { IconVariantSchema } from '@components/icon';
import { z } from 'zod';

export const EmblemSchema = z.object({
  title: z.string(),
  description: z.string(),
  icon: IconVariantSchema,
});

export const UserSchema = z.object({
  id: z.string(),
  email: z.string(),
  fullname: z.string(),
  nickname: z.string(),
  avatar: z.string(),
  groups: z.array(z.string()).optional(),
  emblems: z.array(EmblemSchema).optional(),
});

export const MessageSchema = z.object({
  id: z.string(),
  uid: z.string(),
  content: z.string(),
  timestamp: z.number(),
  reaction: z.string().optional(),
});

const VoteSchema = z.object({
  draw_name: z.string().optional(),
  nickname: z.string().optional(),
  actual: z.string().optional(),
});

export const VotesSchema = z.object({
  id: z.string(),
  winner: VoteSchema,
  finalist: VoteSchema,
  semifinalists: z.tuple([VoteSchema, VoteSchema]),
});

export type Emblem = z.infer<typeof EmblemSchema>;
export type FirestoreUser = z.infer<typeof UserSchema>;
export type Message = z.infer<typeof MessageSchema>;
export type Vote = z.infer<typeof VoteSchema>;
export type Votes = z.infer<typeof VotesSchema>;
