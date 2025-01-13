import { APP_NAME, COPYRIGHT } from '@constants/texts';
import { BackdropProvider } from '@contexts/backdrop';
import { LoadingProvider } from '@contexts/loading';
import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import type { PropsWithChildren } from 'react';
import './globals.css';

const manrope = Manrope({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: APP_NAME,
  description: COPYRIGHT,
};

const RootLayout = async ({ children }: PropsWithChildren<object>) => (
  <html lang="en">
    <head />
    <body id="root" className={`${manrope.className} antialiased overflow-hidden`}>
      <main className="w-dvw h-dvh bg-background-base-alt overflow-hidden">
        <LoadingProvider>
          <BackdropProvider>{children}</BackdropProvider>
        </LoadingProvider>
      </main>
    </body>
  </html>
);

export default RootLayout;
