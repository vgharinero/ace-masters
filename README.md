<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/vgharinero/ace-masters/main/docs/assets/logo-dark.svg">
  <img src="https://raw.githubusercontent.com/vgharinero/ace-masters/main/docs/assets/logo-light.svg" alt="Ace Masters" width="420">
</picture>

**A prediction game for the ATP Tour, made for a group of friends.**

[![CI](https://github.com/vgharinero/ace-masters/actions/workflows/ci.yml/badge.svg)](https://github.com/vgharinero/ace-masters/actions/workflows/ci.yml)
[![Next.js 15](https://img.shields.io/badge/Next.js-15-0073e5)](https://nextjs.org)
[![Firebase](https://img.shields.io/badge/Firebase-Auth%20%C2%B7%20Firestore-0073e5)](https://firebase.google.com)
[![License: MIT](https://img.shields.io/badge/license-MIT-ff7a1a)](LICENSE)

</div>

Before each tournament starts, every player picks the **winner**, the **finalist** and the **two other semifinalists**. When it ends, picks are scored and the group leaderboard updates. Bigger tournaments are worth more points, so a good call at a Grand Slam can turn the season around.

It is a mobile-first web app (the UI is in Spanish) built with Next.js App Router, React Server Components and Firebase. Tournament data comes from [ace-scout](https://github.com/vgharinero/ace-scout), its sibling project: it gathers calendars, draws and results from several free public sources and reconciles them by consensus.

<img src="https://raw.githubusercontent.com/vgharinero/ace-masters/main/docs/assets/screens.png" alt="Four screens of the app with demo data: the season grouped by state, a player's picks against the official results of Roland Garros, a group leaderboard and a profile wall with messages from friends" width="100%">

## How it plays

Each tournament moves through four states, derived from its dates and whether the draw is out:

| State  | When                                   | What you can do                                            |
| ------ | -------------------------------------- | ---------------------------------------------------------- |
| `next` | Upcoming, draw not published           | Nothing yet: it is listed in the calendar                  |
| `soon` | Draw published, tournament not started | Make or edit your picks from the players in the draw       |
| `live` | In progress                            | Picks are locked; see your picks and your friends' picks   |
| `old`  | Finished                               | Compare your picks with the actual results and your points |

**Scoring.** A correct winner is worth 3 points, a correct finalist 2, and each correct semifinalist 1. Two optional extra picks, the player with the most aces and the one with the most double faults, are worth 1 each. That base is multiplied by the tournament category:

| ATP 250 | ATP 500 | Masters 1000 | Grand Slam | Olympics | ATP Finals |
| :-----: | :-----: | :----------: | :--------: | :------: | :--------: |
|   ×1    |   ×2    |      ×3      |     ×4     |    ×4    |     ×5     |

A perfect Grand Slam is worth 28 points without the extra picks, 36 with them. A perfect ATP 250, 7 or 9.

**Groups.** Anyone can create a group and invite friends by sharing its ID. Each group has its own leaderboard, and a player can be in several groups. Whoever leads a group can pin a message for the rest, and achievements (most Italians picked, most first round exits…) go to whoever holds the record in the group.

**Notifications.** Players can turn on push notifications. Until they vote, they get one when a tournament's draw comes out and voting opens, and another when it closes in less than four hours. Once the tournament is scored, everyone who voted gets their points and their place in each of their groups.

**Profiles.** Every player has a profile with their prediction history and a wall where friends can leave messages, which the owner can react to with an emoji.

## Architecture

<img src="https://raw.githubusercontent.com/vgharinero/ace-masters/main/docs/assets/architecture.svg" alt="One tournament through Ace Masters: every hour a GitHub Actions job runs ace-scout, which writes the draw to Firestore; players vote through the Next.js middleware and a Server Action; four hours before voting closes, Cloud Messaging reminds who has not voted; when the results land, the scoring script updates the group leaderboards and the player stats" width="100%">

- **The server owns all data access.** The browser never talks to Firestore: Server Components read through a small typed adapter and every write goes through a Server Action. Firestore is only reachable with the Admin SDK.
- **Authentication at the edge.** Users sign in with Google through Firebase Auth. [next-firebase-auth-edge](https://github.com/awinogrodzki/next-firebase-auth-edge) exchanges the ID token for a signed, HTTP-only session cookie, and the middleware validates it on every request. The Firebase client keeps no credentials in the browser.
- **Validated and authorized actions.** Actions are built with [next-safe-action](https://next-safe-action.dev): Zod validates the input, a middleware resolves the user from the session cookie, and each action checks what that user is allowed to do (only the owner removes a group, votes are only accepted while the draw is open, and so on). Every action is logged with its timing, and wall messages are rate limited.
- **Tag-based caching.** Reads are wrapped in `unstable_cache` with tags such as `users:<uid>` or `users/<uid>/votes/<year>/tour:<id>`. Each action revalidates exactly the tags it touched, so pages stay fast without showing stale data after a change.
- **Releases deploy, merges do not.** Vercel builds production from the `production` branch, and [`release.yml`](.github/workflows/release.yml) moves it to each GitHub release (its tag must match `package.json`). Merges to `main` and Dependabot branches deploy nothing ([`vercel.json`](vercel.json)); other branches get a preview. Players who keep the app open are offered the new version when they come back to it.
- **Scheduled jobs on GitHub Actions.** Every hour, [`sync.yml`](.github/workflows/sync.yml) runs ace-scout, scores the tournaments whose results just landed and sends the notifications.
- **Scoring is idempotent.** [`scripts/score-tournament.mjs`](scripts/score-tournament.mjs) compares every prediction with the results and updates group leaderboards. Each vote remembers the points it already contributed, so the script can be re-run, or run again after a results correction, without double counting.

### Typed Firestore routes

Collection paths are template literal types, and each path maps to the Zod-inferred type of its documents. The compiler knows that `users/${uid}/votes/2025/tour` holds `Votes` and `tournaments/2025/tour` holds `Tournament`, so a read or write with the wrong shape does not compile:

```ts
type VotesRoute = `users/${string}/votes/${number}/tour`;
type TournamentRoute = `tournaments/${number}/tour`;

export type RouteMapping<R extends Route> = {
  users: FirestoreUser;
  groups: Group;
  [key: VotesRoute]: Votes;
  [key: TournamentRoute]: Tournament;
  // ...
}[R];

const tournament = await get(`tournaments/${year}/tour`, id); // Tournament | undefined
const user = await select('users', uid, ['nickname', 'groups']); // { nickname: string; groups?: string[] }
```

### Data model

```
tournaments/{season}/tour/{tournamentId}    name, dates (UTC), surface, category, players[], results
users/{uid}                                 nickname, avatar, groups[], stats, fcmTokens[]
users/{uid}/votes/{season}/tour/{id}        picks, actual results and points per pick
users/{uid}/messages/{messageId}            wall messages and reactions
groups/{groupId}                            name, owner, members: { uid: points }, leaderMessage
reminders/{season}_{tournamentId}           users already told that voting opens or closes, or their points
```

Tournament start and end times are stored in UTC, converted from the local time of the host city, so voting closes at local midnight of the first day, wherever the tournament is played.

### Design system

The UI was designed in Figma by my friend [Dani](https://github.com/ruizsanchezd), and the code follows that design system. Colors, spacing, radii and typography are exported from Figma as tokens ([`tailwind.fig2tw.ts`](tailwind.fig2tw.ts)) and consumed through Tailwind, so the code uses names like `gap-layout-08` or `bg-background-mid` instead of raw values. Components are split into `components/` (primitives such as buttons, inputs or tags) and `fragments/` (compositions such as modals, forms or swipeable slides), and `npm run new:component` scaffolds a new one with the project's conventions.

## Project structure

```
src/
├── actions/       Server Actions, with their Zod schemas and the safe-action client
├── adapters/      Firebase: auth (client and server), Firestore adapter, DTOs
├── app/           Routes (App Router). (private)/ is behind authentication
├── components/    UI primitives
├── fragments/     Composed UI blocks
├── contexts/      React contexts (global loading state)
├── hooks/         Client hooks
├── constants/     Paths, colors, texts
├── shared/        Date, string and logging helpers
└── middleware.ts  Session validation and redirects
scripts/
├── score-tournament.mjs      Scores a finished tournament, refreshes player stats and tells players their points
├── notify-voting.mjs         Tells who has not voted that voting opens or closes
├── push.mjs                  Credentials and push notifications shared by the scripts
├── seed-emulator.mjs         Demo data for the local emulators
└── new.js                    Component and fragment generator
.github/workflows/
├── ci.yml                    Lint, types, formatting and build
├── release.yml               Publishes each GitHub release to production
└── sync.yml                  Hourly: ace-scout, scoring and notifications
```

## Running it locally

You need Node.js 22 or later and a Firebase project with **Authentication** (Google provider) and **Firestore** enabled.

```bash
npm install
cp .env.example .env.local   # fill in your Firebase project
npm run dev
```

The variables are described in [`.env.example`](.env.example).

**Data.** [`sync.yml`](.github/workflows/sync.yml) does everything on a schedule once the repository has three secrets: `FIREBASE_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL` and `FIREBASE_ADMIN_PRIVATE_KEY`. By hand, run [ace-scout](https://github.com/vgharinero/ace-scout) with its Firestore output against the same project, and score a tournament once its results are in:

```bash
npm run score -- 2025 339    # season and tournament ID
```

The same works from GitHub: run `sync.yml` by hand and give it a tournament ID (and its season, if not this year). Scoring also recomputes every player's stats, so it is how to fill them in after importing old seasons.

ace-scout also writes the first round losers, the most aces and the most double faults once its sources confirm them; the scheduled job scores again when they arrive after the rest of the results. A tie has no leader, so that pick scores nothing. To set them by hand instead: `--most-aces "G. Mpetshi Perricard" --most-double-faults "D. Medvedev" --first-round-losers "A,B"`.

**Deploying.** On Vercel, set the production branch to `production` (Settings → Environments → Production). To publish, bump `version` in `package.json` on `main`, then publish a release with the matching tag:

```bash
gh release create v1.1.0 --target main --generate-notes
```

The full steps, with the checks that a release went out, are in [`CONTRIBUTING.md`](CONTRIBUTING.md#releasing).

**Notifications.** Add the Web Push certificate key to `NEXT_PUBLIC_FIREBASE_VAPID_KEY` so players can turn notifications on. The scheduled job sends them, or `npm run notify` by hand.

### Without a Firebase project

`npm run dev:local` starts the Firebase Auth and Firestore emulators, fills them with demo users, groups and tournaments from [`scripts/seed-emulator.mjs`](scripts/seed-emulator.mjs), and then the app. It only needs Java 21 or later for the emulators. Sign in with any of the demo users from the emulator's Google popup, and open the emulator UI at http://127.0.0.1:4000 to look at the data. The seed is reset on every start.

```bash
npm run dev:local
npm run score:local -- 2026 madrid --most-aces "G. Mpetshi Perricard"  # score a demo tournament again
npm run notify:local                                                  # who would be told that voting opens or closes
```

## Stack

Next.js 15 (App Router, Server Components, Server Actions, Edge middleware) · React 19 · TypeScript · Tailwind CSS · Firebase Auth and Firestore · next-firebase-auth-edge · next-safe-action · Zod · React Hook Form · React Spring and use-gesture · GitHub Actions · ESLint, Prettier and Husky

## History

I built Ace Masters by hand in my spare time at the end of 2024, because a group of friends needed an app to run our predictions for ATP tournaments. [Dani](https://github.com/ruizsanchezd) designed it.

In 2026 I prepared it for publication: dependencies were updated to patched versions, a few authorization gaps in the Server Actions were closed, scoring moved from the scraper into this repository, and the scraper was rewritten as the standalone, reusable [ace-scout](https://github.com/vgharinero/ace-scout). I also built the screens and components that had been designed in Figma but never implemented: achievements, the leader's message, player stats, the season selector, the extra picks, the notifications and the toast that offers a newer version.

## License

[MIT](LICENSE). Not affiliated with, endorsed by or connected to the ATP Tour. Tournament and player names belong to their owners.
