import { z } from 'zod';

export const MembersSchema = z.record(z.string(), z.number());

export const GroupSchema = z.object({
  id: z.string(),
  name: z.string(),
  owner: z.string(),
  members: MembersSchema,
});

export type GroupMembers = z.infer<typeof MembersSchema>;
export type Group = z.infer<typeof GroupSchema>;
