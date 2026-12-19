/** The app version (package.json) and the commit it was built from, set in next.config.ts. */
export const APP_VERSION = process.env.NEXT_PUBLIC_APP_VERSION ?? '';
export const BUILD_ID = process.env.NEXT_PUBLIC_BUILD_ID ?? 'dev';
