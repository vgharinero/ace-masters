import { z } from "zod";

export const GroupSchema = z.object({
    id: z.string(),
    name: z.string(),
    owner: z.string(),
    members: z.array(z.string())
})

export type Group = z.infer<typeof GroupSchema>