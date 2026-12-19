# AGENTS.md

Instructions for coding agents working on this repository. The [README](README.md) explains the project; this file covers how to work on it and how to ship it.

## Project

Ace Masters is a Next.js 15 (App Router) and Firebase app, installable as a PWA, where a group of friends predicts the results of ATP tournaments. The UI is in Spanish. Tournament data comes from [ace-scout](https://github.com/vgharinero/ace-scout), a separate Python package released on its own; the scheduled job installs its latest version.

## Commands

| Command                                | What it does                                                                           |
| -------------------------------------- | -------------------------------------------------------------------------------------- |
| `npm run dev:local`                    | The app against the Firebase emulators, seeded with demo users, groups and tournaments |
| `npm run lint`                         | ESLint (`next lint`)                                                                   |
| `npx tsc --noEmit`                     | Type check                                                                             |
| `npm run format`                       | Prettier check (`format:fix` to apply)                                                 |
| `npm run score:local -- <season> <id>` | Score a tournament against the emulators                                               |
| `npm run notify:local`                 | List who would get a voting notification, against the emulators                        |

CI ([`ci.yml`](.github/workflows/ci.yml)) runs lint, types, formatting and the build. The Husky pre-commit hook runs `lint` and `format:fix`. There is no test suite, by choice: do not add one.

## Conventions

- **Design.** The UI follows the Figma design system by [Dani](https://github.com/ruizsanchezd). Use its tokens (`tailwind.fig2tw.ts`, as classes like `bg-background-base` or `px-layout-04`) and the existing `components/` and `fragments/`; build what is missing from the design system's components, without new styles. Do not redesign screens that already exist unless asked.
- **Language.** Code, comments, commits, pull requests and docs in English; UI copy in Spanish.
- **Attribution.** Never add `Co-Authored-By` lines or any AI attribution to commits or pull requests, and the README never mentions AI.
- **Changes.** One pull request per change, merged with a merge commit (`gh pr merge <n> --merge --delete-branch`) once CI passes. Merging does not deploy.
- **Scripts.** `scripts/` run on a schedule against the real database and send real notifications: try them with the `:local` commands, and run `score` or `notify` against production only when asked.

## Deploying

Production deploys only from GitHub releases:

- Vercel builds production from the `production` branch. [`release.yml`](.github/workflows/release.yml) moves that branch to the commit of each published release, after checking that the tag matches `version` in `package.json`.
- [`vercel.json`](vercel.json) turns off deployments for `main` and `dependabot/**`. Other branches get a preview (protected by Vercel Authentication).
- Never push to `production` by hand.

### Releasing

Release only when the owner asks for it.

1. **Pick the version** ([semver](https://semver.org)): patch for fixes, minor for features, major for breaking changes or a redesign. The latest is `gh release view --json tagName`.
2. **Bump it** on a branch with `npm version <x.y.z> --no-git-tag-version` (updates `package.json` and `package-lock.json`), open a pull request titled `Release <x.y.z>`, and merge it once CI passes.
3. **Publish the release** from the updated `main`:

   ```bash
   gh release create v<x.y.z> --target main --title "Ace Masters <x.y.z>" --generate-notes
   ```

4. **Check it went out**, in this order:
   - `gh run list --workflow release.yml --limit 1` finished successfully.
   - `git ls-remote origin production` points to the release commit.
   - Vercel has a production deployment of that commit in the `READY` state.
   - `curl https://ace-masters.vercel.app/api/version` returns the first seven characters of that commit. Players who have the app open are then offered the new version.

If the workflow fails because the tag does not match `package.json`, delete the release and its tag (`gh release delete v<x.y.z> --cleanup-tag`), fix the version and publish again. If the workflow succeeds but Vercel starts no production deployment, stop and report it; do not deploy another way.

### Rolling back

Use Instant Rollback on the previous production deployment in the Vercel dashboard, then fix forward with a new release.
