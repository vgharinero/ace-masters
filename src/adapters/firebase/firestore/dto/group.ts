import { z } from 'zod';

export const MembersSchema = z.record(z.string(), z.number());

export const GroupSchema = z.object({
  id: z.string(),
  name: z.string(),
  owner: z.string(),
  members: MembersSchema,
  /** Written by the leader of the classification. Shown only while its author is still first. */
  leaderMessage: z.object({ uid: z.string(), content: z.string() }).optional(),
});

export type GroupMembers = z.infer<typeof MembersSchema>;
export type Group = z.infer<typeof GroupSchema>;

/** Members by points, highest first. Ties are broken by uid so every screen agrees on who leads. */
export const sortMembers = <T extends [string, number]>(members: T[]) =>
  [...members].sort(([uidA, pointsA], [uidB, pointsB]) => pointsB - pointsA || uidA.localeCompare(uidB));

export const getLeader = (members: GroupMembers) => sortMembers(Object.entries(members))[0]?.[0];
