/**
 * Scores a finished tournament: compares every user's prediction with the actual results
 * and updates the leaderboards of the groups they belong to.
 *
 *   npm run score -- <season> <tournamentId>
 *
 * The tournament document must already contain `results` (written by ace-scout's Firestore sink).
 *
 * The script is idempotent: each vote document remembers the points it already contributed,
 * so groups only receive the difference. Running it twice, or again after a results
 * correction, never double counts.
 *
 * Credentials are read from the same variables as the app (see .env.example).
 * If FIRESTORE_EMULATOR_HOST is set, it runs against the local emulator instead.
 */
import { cert, initializeApp } from 'firebase-admin/app';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';

/** Points for each correct pick, before applying the tournament multiplier. */
const BASE_POINTS = { winner: 3, finalist: 2, semifinalist: 1 };

/** Bigger tournaments are worth more. */
const TOURNAMENT_MULTIPLIERS = { 250: 1, 500: 2, 1000: 3, GS: 4, OS: 4, WC: 5 };

const BATCH_LIMIT = 450;

const scoreVote = (vote, results, type) => {
  const multiplier = TOURNAMENT_MULTIPLIERS[type] ?? 1;
  const picked = new Set([vote.semifinalists?.draw_name_1, vote.semifinalists?.draw_name_2].filter(Boolean));
  const semifinalHits = results.semifinalists.filter((player) => picked.has(player)).length;

  const winner = vote.winner?.draw_name === results.winner ? BASE_POINTS.winner * multiplier : 0;
  const finalist = vote.finalist?.draw_name === results.finalist ? BASE_POINTS.finalist * multiplier : 0;
  const semifinalists = semifinalHits * BASE_POINTS.semifinalist * multiplier;

  return { winner, finalist, semifinalists, total: winner + finalist + semifinalists };
};

const initFirestore = () => {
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

const createBatcher = (db) => {
  let batch = db.batch();
  let pending = 0;

  return {
    async add(operation) {
      operation(batch);
      pending += 1;
      if (pending >= BATCH_LIMIT) await this.flush();
    },
    async flush() {
      if (pending === 0) return;
      await batch.commit();
      batch = db.batch();
      pending = 0;
    },
  };
};

const main = async () => {
  const [season, tid] = process.argv.slice(2);
  if (!season || !tid) {
    console.error('Usage: npm run score -- <season> <tournamentId>');
    process.exit(1);
  }

  const db = initFirestore();
  const tournament = (await db.doc(`tournaments/${season}/tour/${tid}`).get()).data();

  if (!tournament) throw new Error(`Tournament ${season}/${tid} does not exist`);
  if (!tournament.results) throw new Error(`Tournament ${tournament.name} has no results yet`);

  const { results, type } = tournament;
  const [semifinalist1, semifinalist2] = results.semifinalists;
  const actual = {
    'winner.actual': results.winner,
    'finalist.actual': results.finalist,
    'semifinalists.actual_1': semifinalist1,
    'semifinalists.actual_2': semifinalist2,
  };

  console.log(`Scoring ${tournament.name} ${season}: ${results.winner} def. ${results.finalist}`);

  const batcher = createBatcher(db);
  const users = await db.collection('users').get();
  // Users may still reference groups that were deleted: skip those instead of failing the batch
  const groupIds = new Set((await db.collection('groups').select().get()).docs.map((group) => group.id));
  let scored = 0;

  for (const user of users.docs) {
    const voteRef = db.doc(`users/${user.id}/votes/${season}/tour/${tid}`);
    const vote = (await voteRef.get()).data();

    if (!vote?.winner?.draw_name) {
      // No prediction: still store the actual results so the app can show them
      await batcher.add((batch) =>
        batch.set(
          voteRef,
          {
            id: tid,
            winner: { actual: results.winner },
            finalist: { actual: results.finalist },
            semifinalists: { actual_1: semifinalist1, actual_2: semifinalist2 },
          },
          { merge: true },
        ),
      );
      continue;
    }

    const points = scoreVote(vote, results, type);
    const delta = points.total - (vote.points ?? 0);

    await batcher.add((batch) =>
      batch.update(voteRef, {
        ...actual,
        points: points.total,
        'winner.points': points.winner,
        'finalist.points': points.finalist,
        'semifinalists.points': points.semifinalists,
      }),
    );

    if (delta !== 0) {
      for (const groupId of (user.get('groups') ?? []).filter((id) => groupIds.has(id))) {
        await batcher.add((batch) => batch.update(db.doc(`groups/${groupId}`), { [`members.${user.id}`]: FieldValue.increment(delta) }));
      }
    }

    scored += 1;
    console.log(`  ${user.get('nickname') ?? user.id}: ${points.total} pts${delta !== points.total ? ` (delta ${delta})` : ''}`);
  }

  await batcher.flush();
  console.log(`Done: ${scored} predictions scored out of ${users.size} users`);
};

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
