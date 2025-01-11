import { z } from 'zod';

export const updateNicknameSchema = z.object({ nickname: z.string() });
