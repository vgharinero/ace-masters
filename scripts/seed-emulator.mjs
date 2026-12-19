/**
 * Fills the Firebase emulators with a small league to try the app locally:
 *
 *   npm run dev:local
 *
 * starts the emulators, runs this script and then `next dev`. It refuses to run against a real
 * project. Dates are relative to now, so every tournament state (finished, live, open for voting,
 * upcoming) is always present. Finished tournaments are scored with the real scoring script.
 */
import { execFileSync } from 'node:child_process';
import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

if (!process.env.FIRESTORE_EMULATOR_HOST || !process.env.FIREBASE_AUTH_EMULATOR_HOST) {
  console.error('Refusing to seed: FIRESTORE_EMULATOR_HOST and FIREBASE_AUTH_EMULATOR_HOST must point to the emulators');
  process.exit(1);
}

const projectId = process.env.FIREBASE_PROJECT_ID ?? 'demo-ace-masters';
initializeApp({ projectId });
const db = getFirestore();
const auth = getAuth();

const HOUR = 60 * 60;
const DAY = 24 * HOUR;
const now = Math.floor(Date.now() / 1000);
const season = new Date().getFullYear();
const startOfDay = (offsetDays) => {
  const date = new Date();
  date.setUTCHours(0, 0, 0, 0);
  return Math.floor(date.getTime() / 1000) + offsetDays * DAY;
};

/* ─── Users ─────────────────────────────────────────────────────────────── */

const USERS = [
  { id: 'u-ana', fullname: 'Ana García', nickname: 'Ana' },
  { id: 'u-bruno', fullname: 'Bruno Pérez', nickname: 'Bruno' },
  // A fake push token, so `npm run notify:local` has someone to (pretend to) notify about Paris
  { id: 'u-carla', fullname: 'Carla Ruiz', nickname: 'Carla', fcmTokens: ['demo-token-carla'] },
  { id: 'u-david', fullname: 'David López', nickname: 'Dave' },
  { id: 'u-elena', fullname: 'Elena Martín', nickname: 'Ele' },
  { id: 'u-fran', fullname: 'Fran Torres', nickname: 'Fran' },
].map((user) => ({ ...user, email: `${user.id.slice(2)}@example.com`, avatar: '/images/shared/tennis.png' }));

/* ─── Groups ────────────────────────────────────────────────────────────── */

const GROUPS = [
  // Ana owns it: edit, invite and delete
  { id: 'g-jueves', name: 'Liga de los jueves', owner: 'u-ana', members: ['u-ana', 'u-bruno', 'u-carla', 'u-david', 'u-elena'] },
  // Ana is only a member: leave. Bruno ends up first and already wrote his message
  {
    id: 'g-oficina',
    name: 'Los de la oficina',
    owner: 'u-bruno',
    members: ['u-bruno', 'u-ana', 'u-fran'],
    leaderMessage: { uid: 'u-bruno', content: 'Seguid intentándolo, que algún día me pilláis' },
  },
  // A single member: the invite card
  { id: 'g-nuevo', name: 'Grupo nuevo', owner: 'u-carla', members: ['u-carla'] },
];

/* ─── Players and tournaments ───────────────────────────────────────────── */

const PLAYERS = {
  alcaraz: { draw_name: 'C. Alcaraz', flag: 'esp' },
  sinner: { draw_name: 'J. Sinner', flag: 'ita' },
  djokovic: { draw_name: 'N. Djokovic', flag: 'srb' },
  zverev: { draw_name: 'A. Zverev', flag: 'ger' },
  medvedev: { draw_name: 'D. Medvedev', flag: 'rus-deactive' },
  fritz: { draw_name: 'T. Fritz', flag: 'usa' },
  ruud: { draw_name: 'C. Ruud', flag: 'nor' },
  rune: { draw_name: 'H. Rune', flag: 'den' },
  musetti: { draw_name: 'L. Musetti', flag: 'ita' },
  deminaur: { draw_name: 'A. de Minaur', flag: 'aus' },
  humbert: { draw_name: 'U. Humbert', flag: 'fra' },
  mpetshi: { draw_name: 'G. Mpetshi Perricard', flag: 'fra' },
  davidovich: { draw_name: 'A. Davidovich Fokina', flag: 'esp' },
  cobolli: { draw_name: 'F. Cobolli', flag: 'ita' },
  draper: { draw_name: 'J. Draper', flag: 'gbr' },
  shelton: { draw_name: 'B. Shelton', flag: 'usa' },
};
const DRAW = Object.values(PLAYERS);
// ace-scout adds this slot while the qualifying rounds are still being played
const QUALIFIER = { draw_name: 'Qualifier', flag: 'other' };
const name = (key) => PLAYERS[key].draw_name;

const tournament = ({ id, name, country, flag, city, surface, type, start, days, season: year = season, players = true, results }) => ({
  id,
  name,
  country,
  flag,
  cities: [city],
  surface,
  type,
  outdoor: true,
  start,
  end: start + days * DAY,
  season: year,
  ...(players && { players: players === 'qualifier' ? [...DRAW, QUALIFIER] : DRAW }),
  ...(results && { results }),
});

const results = (winner, finalist, semis, extras = {}) => ({
  winner: name(winner),
  finalist: name(finalist),
  semifinalists: semis.map(name),
  ...(extras.aces && { most_aces: name(extras.aces) }),
  ...(extras.doubleFaults && { most_double_faults: name(extras.doubleFaults) }),
  ...(extras.firstRoundLosers && { first_round_losers: extras.firstRoundLosers.map(name) }),
});

const TOURNAMENTS = [
  // Previous season, to try the season selector and the profile votes by year
  tournament({
    id: 'prev-montecarlo',
    name: 'Rolex Monte-Carlo Masters',
    country: 'Monaco',
    flag: 'mon',
    city: 'Monte Carlo',
    surface: 'Clay',
    type: '1000',
    start: now - 380 * DAY,
    days: 8,
    season: season - 1,
    results: results('alcaraz', 'musetti', ['davidovich', 'sinner'], { aces: 'mpetshi', doubleFaults: 'medvedev', firstRoundLosers: ['humbert', 'shelton'] }),
  }),
  tournament({
    id: 'prev-halle',
    name: 'Terra Wortmann Open',
    country: 'Germany',
    flag: 'ger',
    city: 'Halle',
    surface: 'Grass',
    type: '500',
    start: now - 300 * DAY,
    days: 7,
    season: season - 1,
    results: results('sinner', 'zverev', ['medvedev', 'humbert'], { firstRoundLosers: ['cobolli', 'davidovich'] }),
  }),
  // Finished, with every extra: aces, double faults and first round losers
  tournament({
    id: 'madrid',
    name: 'Mutua Madrid Open',
    country: 'Spain',
    flag: 'esp',
    city: 'Madrid',
    surface: 'Clay',
    type: '1000',
    start: now - 40 * DAY,
    days: 12,
    results: results('sinner', 'alcaraz', ['zverev', 'musetti'], {
      aces: 'mpetshi',
      doubleFaults: 'medvedev',
      firstRoundLosers: ['humbert', 'cobolli', 'draper', 'davidovich'],
    }),
  }),
  // Finished, without match statistics (what ace-scout provides today)
  tournament({
    id: 'roland-garros',
    name: 'Roland Garros',
    country: 'France',
    flag: 'fra',
    city: 'Paris',
    surface: 'Clay',
    type: 'GS',
    start: now - 30 * DAY,
    days: 14,
    results: results('alcaraz', 'sinner', ['djokovic', 'musetti'], { firstRoundLosers: ['humbert', 'shelton'] }),
  }),
  // Finished, Ana did not vote
  tournament({
    id: 'queens',
    name: "Queen's Club Championships",
    country: 'United Kingdom',
    flag: 'gbr',
    city: 'London',
    surface: 'Grass',
    type: '500',
    start: now - 14 * DAY,
    days: 7,
    results: results('alcaraz', 'draper', ['fritz', 'rune'], { aces: 'shelton', doubleFaults: 'rune', firstRoundLosers: ['cobolli', 'musetti'] }),
  }),
  // Live
  tournament({ id: 'shanghai', name: 'Rolex Shanghai Masters', country: 'China', flag: 'chn', city: 'Shanghai', surface: 'Hard', type: '1000', start: now - 2 * DAY, days: 10 }),
  // Open for voting, closing in 3 hours: the push notification targets this one
  tournament({ id: 'paris', name: 'Rolex Paris Masters', country: 'France', flag: 'fra', city: 'Paris', surface: 'Hard', type: '1000', start: now + 3 * HOUR, days: 7 }),
  // Open for voting, Ana already voted: edit the prediction
  tournament({ id: 'vienna', name: 'Erste Bank Open', country: 'Austria', flag: 'aut', city: 'Vienna', surface: 'Hard', type: '500', start: now + 2 * DAY, days: 7, players: 'qualifier' }),
  // Upcoming, no draw yet
  tournament({ id: 'finals', name: 'Nitto ATP Finals', country: 'Italy', flag: 'ita', city: 'Turin', surface: 'Hard', type: 'WC', start: now + 20 * DAY, days: 8, players: false }),
];

/* ─── Votes ─────────────────────────────────────────────────────────────── */

const vote = (id, [winner, finalist, semi1, semi2, aces, doubleFaults], nicknames = {}) => ({
  id,
  winner: { draw_name: name(winner), ...(nicknames.winner && { nickname: nicknames.winner }) },
  finalist: { draw_name: name(finalist), ...(nicknames.finalist && { nickname: nicknames.finalist }) },
  semifinalists: { draw_name_1: name(semi1), draw_name_2: name(semi2) },
  ...(aces && { most_aces: { draw_name: name(aces) } }),
  ...(doubleFaults && { most_double_faults: { draw_name: name(doubleFaults) } }),
});

// Each user has a favourite country, so the achievements end up in different hands
const VOTES = {
  'u-ana': {
    [season - 1]: [vote('prev-montecarlo', ['sinner', 'musetti', 'cobolli', 'alcaraz', 'mpetshi', 'medvedev']), vote('prev-halle', ['sinner', 'musetti', 'cobolli', 'zverev'])],
    [season]: [
      vote('madrid', ['sinner', 'musetti', 'cobolli', 'zverev', 'mpetshi', 'rune'], { winner: 'Zanahorio' }),
      vote('roland-garros', ['sinner', 'alcaraz', 'musetti', 'cobolli', 'humbert', 'medvedev']),
      vote('shanghai', ['sinner', 'zverev', 'musetti', 'alcaraz', 'mpetshi', 'medvedev']),
      vote('vienna', ['sinner', 'medvedev', 'cobolli', 'musetti', 'mpetshi', 'medvedev']),
    ],
  },
  'u-bruno': {
    [season - 1]: [vote('prev-montecarlo', ['alcaraz', 'davidovich', 'sinner', 'zverev', 'mpetshi', 'medvedev'])],
    [season]: [
      vote('madrid', ['alcaraz', 'davidovich', 'sinner', 'zverev', 'mpetshi', 'medvedev'], { winner: 'El Murciano' }),
      vote('roland-garros', ['alcaraz', 'davidovich', 'sinner', 'djokovic', 'shelton', 'medvedev']),
      vote('queens', ['alcaraz', 'davidovich', 'fritz', 'draper', 'shelton', 'rune']),
      vote('shanghai', ['alcaraz', 'davidovich', 'sinner', 'djokovic', 'shelton', 'rune']),
      vote('paris', ['alcaraz', 'sinner', 'davidovich', 'zverev', 'mpetshi', 'medvedev']),
    ],
  },
  'u-carla': {
    [season]: [
      vote('madrid', ['zverev', 'humbert', 'mpetshi', 'alcaraz', 'mpetshi', 'medvedev']),
      vote('roland-garros', ['djokovic', 'humbert', 'mpetshi', 'alcaraz', 'mpetshi', 'humbert']),
      vote('queens', ['humbert', 'mpetshi', 'fritz', 'alcaraz', 'mpetshi', 'medvedev']),
    ],
  },
  'u-david': {
    [season]: [vote('madrid', ['djokovic', 'medvedev', 'draper', 'shelton', 'shelton', 'draper']), vote('queens', ['draper', 'alcaraz', 'shelton', 'fritz', 'shelton', 'rune'])],
  },
  // Elena never votes
  'u-fran': {
    [season]: [vote('roland-garros', ['alcaraz', 'sinner', 'djokovic', 'musetti', 'shelton', 'medvedev'])],
  },
};

/* ─── Wall messages ─────────────────────────────────────────────────────── */

const MESSAGES = {
  'u-ana': [
    { uid: 'u-bruno', content: 'Lo de votar siempre a Sinner ya es enfermizo', timestamp: startOfDay(-1), reaction: '😂' },
    { uid: 'u-carla', content: '¿Este finde ves la final?', timestamp: startOfDay(-1) },
    { uid: 'u-david', content: 'Te voy a pillar en la clasificación', timestamp: startOfDay(-6) },
  ],
  'u-bruno': [{ uid: 'u-ana', content: 'Alcaraz no gana ni al parchís', timestamp: startOfDay(-2) }],
};

/* ─── Write everything ──────────────────────────────────────────────────── */

const clear = async () => {
  await fetch(`http://${process.env.FIRESTORE_EMULATOR_HOST}/emulator/v1/projects/${projectId}/databases/(default)/documents`, { method: 'DELETE' });
  await fetch(`http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}/emulator/v1/projects/${projectId}/accounts`, { method: 'DELETE' });
};

const main = async () => {
  await clear();

  // Google accounts, so the emulator's sign-in popup offers them
  const imported = await auth.importUsers(
    USERS.map((user) => ({
      uid: user.id,
      email: user.email,
      emailVerified: true,
      displayName: user.fullname,
      // The avatar lives in the Firestore user document: Auth only accepts absolute photo URLs
      providerData: [{ providerId: 'google.com', uid: `google-${user.id}`, email: user.email, displayName: user.fullname }],
    })),
  );
  if (imported.failureCount > 0) throw new Error(`Could not import users: ${JSON.stringify(imported.errors)}`);

  const batch = db.batch();
  for (const user of USERS) {
    const groups = GROUPS.filter((group) => group.members.includes(user.id)).map((group) => group.id);
    batch.set(db.doc(`users/${user.id}`), { ...user, ...(groups.length > 0 && { groups }) });
  }
  for (const group of GROUPS) {
    batch.set(db.doc(`groups/${group.id}`), { ...group, members: Object.fromEntries(group.members.map((uid) => [uid, 0])) });
  }
  for (const t of TOURNAMENTS) {
    batch.set(db.doc(`tournaments/${t.season}`), {});
    batch.set(db.doc(`tournaments/${t.season}/tour/${t.id}`), t);
  }
  for (const [uid, seasons] of Object.entries(VOTES)) {
    for (const [year, votes] of Object.entries(seasons)) {
      batch.set(db.doc(`users/${uid}/votes/${year}`), {});
      for (const v of votes) batch.set(db.doc(`users/${uid}/votes/${year}/tour/${v.id}`), v);
    }
  }
  for (const [owner, messages] of Object.entries(MESSAGES)) {
    messages.forEach((message, i) => {
      const id = `m-${owner}-${i}`;
      batch.set(db.doc(`users/${owner}/messages/${id}`), { id, ...message });
    });
  }
  await batch.commit();
  console.log(`Seeded ${USERS.length} users, ${GROUPS.length} groups and ${TOURNAMENTS.length} tournaments`);

  // Score the finished tournaments in chronological order, as it would happen for real
  for (const t of TOURNAMENTS.filter((t) => t.results).sort((a, b) => a.end - b.end)) {
    execFileSync(process.execPath, ['scripts/score-tournament.mjs', String(t.season), t.id], { stdio: 'inherit' });
  }
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
