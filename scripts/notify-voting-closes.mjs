/**
 * Reminds the users who have not voted yet that the voting of a tournament closes soon.
 *
 *   npm run notify -- [--hours 4] [--dry-run]
 *
 * Looks for the current season's tournaments with the draw out that start within the next
 * `--hours` (4 by default) and sends a push notification to every browser where a user who has
 * not voted turned notifications on (`users.fcmTokens`). Meant to run on a schedule, every hour
 * for example: each user is reminded once per tournament, tracked in `reminders/{season}_{id}`.
 * Tokens that Firebase reports as no longer valid are removed from the user.
 *
 * Credentials are read from the same variables as the app (see .env.example).
 * If FIRESTORE_EMULATOR_HOST is set, it runs against the local emulator. Cloud Messaging has no
 * emulator, so add --dry-run there: it lists who would be notified without sending anything.
 */
import { cert, initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';

const INVALID_TOKEN_ERRORS = new Set(['messaging/registration-token-not-registered', 'messaging/invalid-registration-token']);

const HOURS_IN_WORDS = { 1: 'una hora', 2: 'dos horas', 3: 'tres horas', 4: 'cuatro horas' };

const parseFlags = (args) => {
  const flags = { hours: 4, dryRun: false };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--dry-run') flags.dryRun = true;
    else if (args[i] === '--hours') flags.hours = Number(args[++i]);
    else throw new Error(`Unknown argument: ${args[i]}`);
  }
  if (!(flags.hours > 0)) throw new Error('--hours must be a positive number');

  return flags;
};

const initApp = () => {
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
};

const main = async () => {
  const { hours, dryRun } = parseFlags(process.argv.slice(2));
  initApp();
  const db = getFirestore();

  const now = Math.floor(Date.now() / 1000);
  const season = new Date().getUTCFullYear();
  const closing = (await db.collection(`tournaments/${season}/tour`).where('start', '>', now).where('start', '<=', now + hours * 3600).get()).docs
    .map((doc) => doc.data())
    // Voting opens with the draw: without players there is nothing to vote yet
    .filter((tournament) => tournament.players?.length);

  if (!closing.length) {
    console.log(`No tournament closes its voting in the next ${hours}h`);
    return;
  }

  const users = (await db.collection('users').get()).docs;

  for (const tournament of closing) {
    const reminderRef = db.collection('reminders').doc(`${season}_${tournament.id}`);
    const reminded = new Set((await reminderRef.get()).data()?.uids ?? []);
    const pending = [];

    for (const user of users) {
      if (reminded.has(user.id)) continue;
      const vote = await db.doc(`users/${user.id}/votes/${season}/tour/${tournament.id}`).get();
      if (vote.data()?.winner?.draw_name) continue;

      pending.push(user);
    }

    console.log(`${tournament.name}: ${pending.length} users without a vote`);
    const sent = [];

    for (const user of pending) {
      const { nickname, fcmTokens = [] } = user.data();
      if (!fcmTokens.length) {
        console.log(`  ${nickname}: notifications off`);
        continue;
      }

      if (dryRun) {
        console.log(`  ${nickname}: would notify ${fcmTokens.length} browser(s)`);
        continue;
      }

      const { responses, successCount } = await getMessaging().sendEachForMulticast({
        tokens: fcmTokens,
        notification: {
          title: 'Es hora de votar en Ace Masters',
          body: `Quedan menos de ${HOURS_IN_WORDS[hours] ?? `${hours} horas`} para que se cierre la votación del ${tournament.name}.`,
        },
        data: { link: `/tournaments/${season}/${tournament.id}` },
      });

      const invalid = fcmTokens.filter((_, i) => INVALID_TOKEN_ERRORS.has(responses[i].error?.code));
      if (invalid.length) await user.ref.update({ fcmTokens: FieldValue.arrayRemove(...invalid) });

      console.log(`  ${nickname}: sent to ${successCount}/${fcmTokens.length} browser(s)${invalid.length ? `, removed ${invalid.length} stale token(s)` : ''}`);
      if (successCount) sent.push(user.id);
    }

    if (sent.length) await reminderRef.set({ uids: FieldValue.arrayUnion(...sent) }, { merge: true });
  }
};

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
