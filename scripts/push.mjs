/**
 * What the scheduled scripts share: Firebase credentials and sending a push notification to
 * every browser where a user turned notifications on (`users.fcmTokens`).
 *
 * Credentials are read from the same variables as the app (see .env.example). If
 * FIRESTORE_EMULATOR_HOST is set, the scripts run against the local emulator, and since Cloud
 * Messaging has no emulator, notifications are listed instead of sent.
 */
import { cert, initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';

const INVALID_TOKEN_ERRORS = new Set(['messaging/registration-token-not-registered', 'messaging/invalid-registration-token']);

export const initFirestore = () => {
  const { FIREBASE_PROJECT_ID, FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY, FIRESTORE_EMULATOR_HOST } = process.env;

  if (FIRESTORE_EMULATOR_HOST) {
    initializeApp({ projectId: FIREBASE_PROJECT_ID ?? 'demo-ace-masters' });
  } else {
    initializeApp({
      credential: cert({
        projectId: FIREBASE_PROJECT_ID,
        clientEmail: FIREBASE_ADMIN_CLIENT_EMAIL,
        privateKey: FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    });
  }

  return getFirestore();
};

/**
 * Sends one notification to all of a user's browsers and removes the tokens Firebase reports as
 * no longer valid. Returns 'sent' when it reached at least one browser, 'off' when the user has
 * notifications off, 'failed' when no browser took it and 'dry' when it only listed it.
 */
export const sendPush = async (user, { title, body, link }, { dryRun = false } = {}) => {
  const { nickname, fcmTokens = [] } = user.data();
  if (!fcmTokens.length) {
    console.log(`  ${nickname}: notifications off`);
    return 'off';
  }

  if (dryRun || process.env.FIRESTORE_EMULATOR_HOST) {
    console.log(`  ${nickname}: would notify ${fcmTokens.length} browser(s): ${title} · ${body}`);
    return 'dry';
  }

  const { responses, successCount } = await getMessaging().sendEachForMulticast({ tokens: fcmTokens, notification: { title, body }, data: { link } });

  const invalid = fcmTokens.filter((_, i) => INVALID_TOKEN_ERRORS.has(responses[i].error?.code));
  if (invalid.length) await user.ref.update({ fcmTokens: FieldValue.arrayRemove(...invalid) });

  console.log(`  ${nickname}: sent to ${successCount}/${fcmTokens.length} browser(s)${invalid.length ? `, removed ${invalid.length} stale token(s)` : ''}`);
  return successCount > 0 ? 'sent' : 'failed';
};
