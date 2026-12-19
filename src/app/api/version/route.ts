import { BUILD_ID } from '@constants/version';

// The deployment the server runs now, compared by open pages with the one they were built from
export const dynamic = 'force-dynamic';

export const GET = () => Response.json({ build: BUILD_ID }, { headers: { 'Cache-Control': 'no-store' } });
