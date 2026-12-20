import { APP_NAME, DESCRIPTION, TAGLINE } from '@constants/texts';
import type { MetadataRoute } from 'next';

// Lets players add the app to their home screen, where it opens without the browser bars
const manifest = (): MetadataRoute.Manifest => ({
  name: APP_NAME,
  short_name: APP_NAME,
  description: `${TAGLINE} ${DESCRIPTION}`,
  id: '/',
  start_url: '/tournaments',
  scope: '/',
  display: 'standalone',
  background_color: '#f7f7f7',
  theme_color: '#f7f7f7',
  lang: 'es',
  icons: [
    { src: '/images/shared/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/images/shared/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/images/shared/icon-maskable-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
    { src: '/images/shared/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    // No icon.svg here: it turns the crown white in dark mode for the browser tab, and Android would
    // draw that white crown on the light splash. The installed app always shows these fixed colours.
  ],
});

export default manifest;
