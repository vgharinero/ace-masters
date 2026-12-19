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
  appleWebApp: { title: APP_NAME },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1.0,
  themeColor: '#f7f7f7',
};

const RootLayout = async ({ children }: PropsWithChildren<object>) => (
  <html lang="es">
    <body id="root" className={`${manrope.className} antialiased overflow-hidden`}>
      <main className="w-dvw h-dvh bg-background-base-alt overflow-hidden">
        <LoadingProvider>{children}</LoadingProvider>
      </main>
    </body>
  </html>
);

export default RootLayout;
