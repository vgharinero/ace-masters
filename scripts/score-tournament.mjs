/**
 * Scores a finished tournament: compares every user's prediction with the actual results
 * and updates the leaderboards of the groups they belong to.
 *
 *   npm run score -- <season> <tournamentId> [--most-aces "<player>"] [--most-double-faults "<player>"] [--first-round-losers "<p1>,<p2>"]
 *
 * The tournament document must already contain `results` (written by ace-scout's Firestore sink).
 * ace-scout also writes the first round losers, the most aces and the most double faults once
 * its sources confirm them (a tie has no leader). The optional flags set them by hand instead:
 * they are merged into `results` first.
 *
 * After scoring, every user's `stats` (picks per country, first round exits, aces and double
 * faults hits) are recomputed from all their predictions. The app derives achievements from them.
 *
 * The script is idempotent: each vote document remembers the points it already contributed,
 * so groups only receive the difference. Running it twice, or again after a results
 * correction, never double counts.
 *
 * The first time a vote is scored, its user gets a notification with their points and their
 * place in each of their groups. Later runs (corrections, the statistics picks arriving after
 * the rest of the results) update the points silently. Who was told is also tracked in
 * `reminders/{season}_{id}` (`scored`), so a failed run never notifies twice.
 *
 * Credentials are read from the same variables as the app (see .env.example).
 * If FIRESTORE_EMULATOR_HOST is set, it runs against the local emulator instead, and lists the
 * notifications instead of sending them.
 */
import { FieldValue } from 'firebase-admin/firestore';
import { initFirestore, sendPush } from './push.mjs';

/** Points for each correct pick, before applying the tournament multiplier. */
const BASE_POINTS = { winner: 3, finalist: 2, semifinalist: 1, mostAces: 1, mostDoubleFaults: 1 };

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
  const hit = (pick, actual) => actual !== undefined && pick !== undefined && pick === actual;
  const mostAces = hit(vote.most_aces?.draw_name, results.most_aces) ? BASE_POINTS.mostAces * multiplier : 0;
  const mostDoubleFaults = hit(vote.most_double_faults?.draw_name, results.most_double_faults) ? BASE_POINTS.mostDoubleFaults * multiplier : 0;

  return { winner, finalist, semifinalists, mostAces, mostDoubleFaults, total: winner + finalist + semifinalists + mostAces + mostDoubleFaults };
};

/** Every player picked in one prediction, once. */
const pickedPlayers = (vote) =>
  [
    ...new Set(
      [
        vote.winner?.draw_name,
        vote.finalist?.draw_name,
        vote.semifinalists?.draw_name_1,
        vote.semifinalists?.draw_name_2,
        vote.most_aces?.draw_name,
        vote.most_double_faults?.draw_name,
      ].filter(Boolean),
    ),
  ];

/** Recomputes a user's stats from scratch, so it is idempotent like the scoring. */
const computeStats = async (db, uid, getTournament) => {
  const stats = { picks: {}, first_round_exits: 0, aces_hits: 0, double_faults_hits: 0 };
  const seasons = await db.collection(`users/${uid}/votes`).listDocuments();

  for (const season of seasons) {
    const votes = await season.collection('tour').get();
    for (const doc of votes.docs) {
      const vote = doc.data();
      if (!vote.winner?.draw_name) continue;

      const tournament = await getTournament(season.id, doc.id);
      const flags = new Map(tournament?.players?.map((player) => [player.draw_name, player.flag]));
      const players = pickedPlayers(vote);
      for (const player of players) {
        const flag = flags.get(player);
        if (flag) stats.picks[flag] = (stats.picks[flag] ?? 0) + 1;
      }

      const results = tournament?.results;
      if (!results) continue;
      const losers = new Set(results.first_round_losers ?? []);
      stats.first_round_exits += players.filter((player) => losers.has(player)).length;
      if (results.most_aces && vote.most_aces?.draw_name === results.most_aces) stats.aces_hits += 1;
      if (results.most_double_faults && vote.most_double_faults?.draw_name === results.most_double_faults) stats.double_faults_hits += 1;
    }
  }

  return stats;
};

/** A user's place in a group, as the classification shows it: by points, ties broken by uid. */
const placeIn = (members, uid) =>
  Object.entries(members)
    .sort(([uidA, pointsA], [uidB, pointsB]) => pointsB - pointsA || uidA.localeCompare(uidB))
    .findIndex(([member]) => member === uid) + 1;

/** "2.º en Los del club y 1.º en Familia" */
const describePlaces = (places) => {
  const parts = places.map(({ place, name }) => `${place}.º en ${name}`);
  return parts.length > 1 ? `${parts.slice(0, -1).join(', ')} y ${parts.at(-1)}` : parts[0];
};

/** Reads `--name value` flags after the positional arguments. */
const parseFlags = (args) => {
  const flags = {};
  for (let i = 0; i < args.length; i += 2) {
    if (!args[i].startsWith('--') || args[i + 1] === undefined) throw new Error(`Unexpected argument ${args[i]}`);
    flags[args[i].slice(2)] = args[i + 1];
  }
  return flags;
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
  const [season, tid, ...rest] = process.argv.slice(2);
  if (!season || !tid) {
    console.error('Usage: npm run score -- <season> <tournamentId> [--most-aces "<player>"] [--most-double-faults "<player>"] [--first-round-losers "<p1>,<p2>"]');
    process.exit(1);
  }
  const flags = parseFlags(rest);

  const db = initFirestore();
  const tournamentRef = db.doc(`tournaments/${season}/tour/${tid}`);
  const tournament = (await tournamentRef.get()).data();

  if (!tournament) throw new Error(`Tournament ${season}/${tid} does not exist`);
  if (!tournament.results) throw new Error(`Tournament ${tournament.name} has no results yet`);

  const extras = {
    ...(flags['most-aces'] && { 'results.most_aces': flags['most-aces'] }),
    ...(flags['most-double-faults'] && { 'results.most_double_faults': flags['most-double-faults'] }),
    ...(flags['first-round-losers'] && { 'results.first_round_losers': flags['first-round-losers'].split(',').map((player) => player.trim()) }),
  };
  if (Object.keys(extras).length > 0) {
    await tournamentRef.update(extras);
    Object.assign(tournament, (await tournamentRef.get()).data());
  }

  const { results, type } = tournament;
  const [semifinalist1, semifinalist2] = results.semifinalists;
  const actual = {
    'winner.actual': results.winner,
    'finalist.actual': results.finalist,
    'semifinalists.actual_1': semifinalist1,
    'semifinalists.actual_2': semifinalist2,
    ...(results.most_aces && { 'most_aces.actual': results.most_aces }),
    ...(results.most_double_faults && { 'most_double_faults.actual': results.most_double_faults }),
  };

  console.log(`Scoring ${tournament.name} ${season}: ${results.winner} def. ${results.finalist}`);

  const batcher = createBatcher(db);
  const users = await db.collection('users').get();
  // Users may still reference groups that were deleted: skip those instead of failing the batch
  const groupIds = new Set((await db.collection('groups').select().get()).docs.map((group) => group.id));
  let scored = 0;
  const firstScored = new Map();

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
            ...(results.most_aces && { most_aces: { actual: results.most_aces } }),
            ...(results.most_double_faults && { most_double_faults: { actual: results.most_double_faults } }),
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
        ...(vote.most_aces?.draw_name && { 'most_aces.points': points.mostAces }),
        ...(vote.most_double_faults?.draw_name && { 'most_double_faults.points': points.mostDoubleFaults }),
      }),
    );

    if (delta !== 0) {
      for (const groupId of (user.get('groups') ?? []).filter((id) => groupIds.has(id))) {
        await batcher.add((batch) => batch.update(db.doc(`groups/${groupId}`), { [`members.${user.id}`]: FieldValue.increment(delta) }));
      }
    }

    scored += 1;
    // Only a vote scored for the first time brings a notification: tournaments scored before
    // this existed, or rescored after a correction, stay silent
    if (vote.points === undefined) firstScored.set(user.id, points.total);
    console.log(`  ${user.get('nickname') ?? user.id}: ${points.total} pts${delta !== points.total ? ` (delta ${delta})` : ''}`);
  }

  await batcher.flush();
  console.log(`Done: ${scored} predictions scored out of ${users.size} users`);

  const tournaments = new Map();
  const getTournament = async (season, id) => {
    const key = `${season}/${id}`;
    if (!tournaments.has(key)) tournaments.set(key, (await db.doc(`tournaments/${season}/tour/${id}`).get()).data());
    return tournaments.get(key);
  };
  for (const user of users.docs) {
    const stats = await computeStats(db, user.id, getTournament);
    await batcher.add((batch) => batch.update(user.ref, { stats }));
  }
  await batcher.flush();
  console.log(`Stats refreshed for ${users.size} users`);

  await notifyResults(db, { season, tid, tournament, users: users.docs, firstScored, groupIds });
};

/** Tells each user who voted their points and places, once per tournament. */
const notifyResults = async (db, { season, tid, tournament, users, firstScored, groupIds }) => {
  const reminderRef = db.collection('reminders').doc(`${season}_${tid}`);
  const notified = new Set((await reminderRef.get()).data()?.scored ?? []);
  const pending = users.filter((user) => firstScored.has(user.id) && !notified.has(user.id));
  if (!pending.length) return;

  console.log(`Notifying ${pending.length} users of their points`);
  const groups = new Map();
  const getGroup = async (id) => {
    if (!groups.has(id)) groups.set(id, (await db.doc(`groups/${id}`).get()).data());
    return groups.get(id);
  };

  const sent = [];
  for (const user of pending) {
    const points = firstScored.get(user.id);
    const places = [];
    for (const groupId of (user.get('groups') ?? []).filter((id) => groupIds.has(id))) {
      const group = await getGroup(groupId);
      if (group?.members?.[user.id] !== undefined) places.push({ place: placeIn(group.members, user.id), name: group.name });
    }

    const notice = {
      title: `${tournament.name}: ${points === 1 ? '1 punto' : `${points} puntos`}`,
      body: places.length ? `Vas ${describePlaces(places)}.` : 'Únete a un grupo para competir con tus amigos.',
      link: `/tournaments/${season}/${tid}`,
    };
    // Users with notifications off count as told: turning them on later must not bring old results
    const outcome = await sendPush(user, notice);
    if (outcome === 'sent' || outcome === 'off') sent.push(user.id);
  }

  if (sent.length) await reminderRef.set({ scored: FieldValue.arrayUnion(...sent) }, { merge: true });
};

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
