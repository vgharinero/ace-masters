import { z } from 'zod';

export const GroupSchema = z.object({
  id: z.string(),
  name: z.string(),
  owner: z.string(),
  members: z.record(z.string(), z.number()),
});

export type Group = z.infer<typeof GroupSchema>;
