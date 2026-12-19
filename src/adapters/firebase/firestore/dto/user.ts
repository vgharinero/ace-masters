import { IconVariantSchema } from '@components/icon';
import { z } from 'zod';

export const EmblemSchema = z.object({
  title: z.string(),
  description: z.string(),
  icon: IconVariantSchema,
});

/** Aggregated by the scoring script from every prediction of the user. */
export const UserStatsSchema = z.object({
  /** Players picked per flag, e.g. { ita: 16, esp: 3 }. Each player counts once per tournament. */
  picks: z.record(z.string(), z.number()),
  /** Picked players who lost their first match. */
  first_round_exits: z.number(),
  /** Correct "most aces" picks. */
  aces_hits: z.number(),
  /** Correct "most double faults" picks. */
  double_faults_hits: z.number(),
});

export const UserSchema = z.object({
  id: z.string(),
  email: z.string(),
  fullname: z.string(),
  nickname: z.string(),
  avatar: z.string(),
  groups: z.array(z.string()).optional(),
  emblems: z.array(EmblemSchema).optional(),
  stats: UserStatsSchema.optional(),
  /** Firebase Cloud Messaging tokens of the devices where the user enabled notifications. */
  fcmTokens: z.array(z.string()).optional(),
});

export const MessageSchema = z.object({
  id: z.string(),
  uid: z.string(),
  content: z.string(),
  timestamp: z.number(),
  reaction: z.string().optional(),
});

export const VoteSchema = z.object({
  draw_name: z.string().optional(),
  nickname: z.string().optional(),
  actual: z.string().optional(),
  points: z.number().optional(),
});

export const MultipleVoteSchema = z.object({
  draw_name_1: z.string().optional(),
  nickname_1: z.string().optional(),
  actual_1: z.string().optional(),
  draw_name_2: z.string().optional(),
  nickname_2: z.string().optional(),
  actual_2: z.string().optional(),
  points: z.number().optional(),
});

export const VotesSchema = z.object({
  id: z.string(),
  points: z.number().optional(),
  winner: VoteSchema,
  finalist: VoteSchema,
  semifinalists: MultipleVoteSchema,
  most_aces: VoteSchema.optional(),
  most_double_faults: VoteSchema.optional(),
});

export type Emblem = z.infer<typeof EmblemSchema>;
export type UserStats = z.infer<typeof UserStatsSchema>;
export type FirestoreUser = z.infer<typeof UserSchema>;
export type Message = z.infer<typeof MessageSchema>;
export type Vote = z.infer<typeof VoteSchema>;
export type MultipleVote = z.infer<typeof MultipleVoteSchema>;
export type Votes = z.infer<typeof VotesSchema>;

export const isMultipleVote = (vote: Vote | MultipleVote): vote is MultipleVote => 'draw_name_1' in vote || 'actual_1' in vote;
