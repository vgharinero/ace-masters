import { IconVariantSchema } from '@components/icon';
import { z } from 'zod';

export const EmblemSchema = z.object({
  title: z.string(),
  description: z.string(),
  icon: IconVariantSchema,
});

export const MessagesSchema = z.record(
  z.number(),
  z.object({
    content: z.string(),
    user: z.string(),
    reaction: z.string().optional(),
  }),
);

export const UserSchema = z.object({
  id: z.string(),
  email: z.string(),
  fullname: z.string(),
  nickname: z.string(),
  avatar: z.string(),
  groups: z.array(z.string()).optional(),
  emblems: z.array(EmblemSchema).optional(),
  messages: MessagesSchema.optional(),
});

export type Emblem = z.infer<typeof EmblemSchema>;
export type Messages = z.infer<typeof MessagesSchema>;
export type FirestoreUser = z.infer<typeof UserSchema>;
