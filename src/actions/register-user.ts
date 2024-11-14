'use server';

import { exists, set } from '@firebase/firestore/server';
import type { FirestoreUser } from '@firebase/firestore/types';
import { buildServerLogger } from '@shared/logger';

const log = buildServerLogger('Actions.RegisterUser');

export const registerUser = async (user: FirestoreUser) => {
  log('Registering user');

  if (await exists('users', user.id)) {
    log('It already exists', 'warn');
    return;
  }

  await set('users', user.id, user);
  log('Successfully registered');
};
