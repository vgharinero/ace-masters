import { APP_NAME, COPYRIGHT } from '@constants/texts';
import { AuthProvider } from '@contexts/auth';
import { BackdropProvider } from '@contexts/backdrop';
import { LoadingProvider } from '@contexts/loading';
import { UserProvider } from '@contexts/user';
import { authConfig } from '@firebase/server.config';
import { tokensToUser } from '@shared/user';
import type { Metadata } from 'next';
import { getTokens } from 'next-firebase-auth-edge';
import { Manrope } from 'next/font/google';
import { cookies, headers } from 'next/headers';
import type { PropsWithChildren } from 'react';
import './globals.css';

const manrope = Manrope({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: APP_NAME,
  description: COPYRIGHT,
};

const RootLayout = async ({ children }: PropsWithChildren<object>) => {
  const tokens = await getTokens(await cookies(), { ...authConfig, headers: await headers() });
  const serverUser = tokens ? tokensToUser(tokens) : null;

  return (
    <html lang="en">
      <head />
      <body id="root" className={`${manrope.className} antialiased`}>
        <main className="w-dvw h-dvh bg-background-base-alt overflow-hidden">
          <LoadingProvider>
            <BackdropProvider>
              <AuthProvider serverUser={serverUser}>
                <UserProvider>{children}</UserProvider>
              </AuthProvider>
            </BackdropProvider>
          </LoadingProvider>
        </main>
      </body>
    </html>
  );
};

export default RootLayout;
