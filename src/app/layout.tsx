import { APP_NAME, COPYRIGHT, DESCRIPTION, TAGLINE } from '@constants/texts';
import { LoadingProvider } from '@contexts/loading';
import type { Metadata, Viewport } from 'next';
import { Manrope } from 'next/font/google';
import type { PropsWithChildren } from 'react';
import './globals.css';

const manrope = Manrope({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: APP_NAME,
  description: `${TAGLINE} ${DESCRIPTION}`,
  authors: [{ name: COPYRIGHT }],
  // iOS keeps the status bar opaque above the page. black-translucent would put the page under it,
  // but with white text, which disappears on the light app
  appleWebApp: { title: APP_NAME, statusBarStyle: 'default' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1.0,
  themeColor: '#f7f7f7',
  // The page reaches under the home indicator and the gesture bar; bars pinned to the bottom pad
  // themselves with env(safe-area-inset-bottom) so they fill that area in their own colour
  viewportFit: 'cover',
};

const RootLayout = async ({ children }: PropsWithChildren<object>) => (
  <html lang="es">
    <body id="root" className={`${manrope.className} antialiased overflow-hidden`}>
      <main className="w-dvw h-dvh pt-safe-top px-safe-x bg-background-base-alt overflow-hidden">
        <LoadingProvider>{children}</LoadingProvider>
      </main>
    </body>
  </html>
);

export default RootLayout;
