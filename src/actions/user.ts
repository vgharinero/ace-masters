'use server';

import { UserSchema } from "@firebase/firestore/dto";
import { exists, set } from "@firebase/firestore/server";
import { z } from "zod";
import { ActionError, authActionClient } from "./safe-action";

export const newUser = authActionClient
  .metadata({ name: 'NewUser' })
  .schema(z.object({ user: UserSchema }))
  .action(async ({ parsedInput: { user }, ctx: { uid } }) => {
    if (user.id !== uid) throw new ActionError(`mismatched user id and cookies uid, ${user.id}!=${uid}`)
    if (await exists('users', user.id)) throw new ActionError('user already exists')
    
    await set('users', user.id, user)
  });