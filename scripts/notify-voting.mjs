/**
 * Tells the users who have not voted yet that a tournament's voting is open, and again when it
 * closes soon.
 *
 *   npm run notify -- [--hours 4] [--dry-run]
 *
 * Voting opens with the draw (the tournament gets its players) and closes when the tournament
 * starts. Each run looks at the current season's tournaments with the draw out that have not
 * started:
 *
 * - "Ya puedes votar" for those starting in more than `--hours` (4 by default).
 * - "Es hora de votar" for those starting within `--hours`.
 *
 * Meant to run on a schedule, every hour for example: each user gets each notice once per
 * tournament, tracked in `reminders/{season}_{id}` (`opened` and `uids`), and only while they
 * still have no prediction.
 */
import { FieldValue } from 'firebase-admin/firestore';
import { initFirestore, sendPush } from './push.mjs';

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

const NOTICES = {
  // The field of `reminders/{season}_{id}` that lists who got it, and its text
  opened: (tournament) => ({
    title: 'Ya puedes votar en Ace Masters',
    body: `Ha salido el cuadro del ${tournament.name}. Elige a tu campeón antes de que empiece.`,
  }),
  uids: (tournament, hours) => ({
    title: 'Es hora de votar en Ace Masters',
    body: `Quedan menos de ${HOURS_IN_WORDS[hours] ?? `${hours} horas`} para que se cierre la votación del ${tournament.name}.`,
  }),
};

const main = async () => {
  const { hours, dryRun } = parseFlags(process.argv.slice(2));
  const db = initFirestore();

  const now = Math.floor(Date.now() / 1000);
  const season = new Date().getUTCFullYear();
  const open = (await db.collection(`tournaments/${season}/tour`).where('start', '>', now).get()).docs
    .map((doc) => doc.data())
    // Voting opens with the draw: without players there is nothing to vote yet
    .filter((tournament) => tournament.players?.length);

  if (!open.length) {
    console.log('No tournament has its voting open');
    return;
  }

  const users = (await db.collection('users').get()).docs;

  for (const tournament of open) {
    const field = tournament.start <= now + hours * 3600 ? 'uids' : 'opened';
    const reminderRef = db.collection('reminders').doc(`${season}_${tournament.id}`);
    const notified = new Set((await reminderRef.get()).data()?.[field] ?? []);
    const pending = [];

    for (const user of users) {
      if (notified.has(user.id)) continue;
      const vote = await db.doc(`users/${user.id}/votes/${season}/tour/${tournament.id}`).get();
      if (vote.data()?.winner?.draw_name) continue;

      pending.push(user);
    }

    console.log(`${tournament.name} (${field === 'uids' ? 'closes soon' : 'open'}): ${pending.length} users without a vote`);
    const sent = [];

    for (const user of pending) {
      const notice = { ...NOTICES[field](tournament, hours), link: `/tournaments/${season}/${tournament.id}` };
      if ((await sendPush(user, notice, { dryRun })) === 'sent') sent.push(user.id);
    }

    if (sent.length) await reminderRef.set({ [field]: FieldValue.arrayUnion(...sent) }, { merge: true });
  }
};

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
