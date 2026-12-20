# Contributing

The [README](README.md) explains what Ace Masters is and how it is built. This file covers the day-to-day: running it, the conventions the code follows and how a version is shipped.

## Development

| Command                                | What it does                                                                           |
| -------------------------------------- | -------------------------------------------------------------------------------------- |
| `npm run dev:local`                    | The app against the Firebase emulators, seeded with demo users, groups and tournaments |
| `npm run lint`                         | ESLint (`next lint`)                                                                   |
| `npx tsc --noEmit`                     | Type check                                                                             |
| `npm run format`                       | Prettier check (`format:fix` to apply)                                                 |
| `npm run score:local -- <season> <id>` | Score a tournament against the emulators                                               |
| `npm run notify:local`                 | List who would get a voting notification, against the emulators                        |

CI ([`ci.yml`](.github/workflows/ci.yml)) runs lint, types, formatting and the build, and the pre-commit hook runs `lint` and `format:fix`. There is no test suite, on purpose.

Tournament data comes from [ace-scout](https://github.com/vgharinero/ace-scout), a separate Python package with its own releases; the scheduled job installs its latest version.

## Conventions

- **Design.** The UI follows the Figma design system by [Dani](https://github.com/ruizsanchezd). Use its tokens (`tailwind.fig2tw.ts`, as classes like `bg-background-base` or `px-layout-04`) and the existing `components/` and `fragments/`; build what is missing from the design system's components, without new styles.
- **Language.** Code, comments, commits, pull requests and docs in English; the UI in Spanish.
- **Pull requests.** One per change, merged with a merge commit once CI passes. Merging does not deploy.
- **Scripts.** `scripts/` run every hour against the real database and send real notifications. Try changes with the `:local` commands first.

## Releasing

Production deploys only from GitHub releases:

- Vercel builds production from the `production` branch, and [`release.yml`](.github/workflows/release.yml) moves that branch to the commit of each published release, after checking that the tag matches `version` in `package.json`.
- [`vercel.json`](vercel.json) turns off deployments for `main` and `dependabot/**`. Other branches get a preview, protected by Vercel Authentication.
- `production` only moves through releases; it is never pushed by hand.

### Publishing a version

1. **Pick the version** ([semver](https://semver.org)): patch for fixes, minor for features, major for breaking changes or a redesign. The latest is `gh release view --json tagName`.
2. **Bump it** on a branch with `npm version <x.y.z> --no-git-tag-version`, which updates `package.json` and `package-lock.json`. Open a pull request titled `Release <x.y.z>` and merge it once CI passes.
3. **Publish the release** from the updated `main`:

   ```bash
   gh release create v<x.y.z> --target main --title "Ace Masters <x.y.z>" --generate-notes
   ```

4. **Check it went out**, in this order:
   - `gh run list --workflow release.yml --limit 1` finished successfully.
   - `git ls-remote origin production` points to the release commit.
   - Vercel has a production deployment of that commit, ready.
   - `curl https://ace-masters.vercel.app/api/version` returns the first seven characters of that commit. Players who have the app open are then offered the new version.

If the workflow fails because the tag does not match `package.json`, delete the release and its tag (`gh release delete v<x.y.z> --cleanup-tag`), fix the version and publish again. If the workflow succeeds but Vercel starts no production deployment, look at the project's Git settings before trying anything else.

### Rolling back

Use Instant Rollback on the previous production deployment in the Vercel dashboard, then fix forward with a new release.
