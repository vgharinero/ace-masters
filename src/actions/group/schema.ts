import { z } from 'zod';

export const newGroupSchema = z.object({ groupName: z.string().min(3) });

export const joinGroupSchema = z.object({ groupId: z.string() });

export const removeGroupSchema = z.object({ groupId: z.string() });

export const leaveGroupSchema = z.object({ groupId: z.string() });

export const updateGroupSchema = z.object({ groupName: z.string().min(3) });

export const leaderMessageSchema = z.object({ content: z.string().trim().max(140) });
