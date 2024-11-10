import { APP_NAME, COPYRIGHT } from '@ace/constants/texts';
import { AuthProvider } from '@ace/contexts/auth';
import { authConfig } from '@ace/firebase/config';
import { geistMono, geistSans } from '@ace/fonts';
import { tokensToUser } from '@ace/shared/user';
import type { Metadata } from 'next';
import { getTokens } from 'next-firebase-auth-edge';
import { cookies, headers } from 'next/headers';
import type { PropsWithChildren } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: APP_NAME,
  description: COPYRIGHT,
};

const RootLayout = async ({ children }: PropsWithChildren<object>) => {
  const tokens = await getTokens(await cookies(), { ...authConfig, headers: await headers() });
  const authUser = tokens ? tokensToUser(tokens) : null;

  return (
    <html lang="en">
      <head />
      <body id="root" className={`${geistSans.variable} ${geistMono.variable} antialiased `}>
        <main className="w-dvw h-dvh bg-background-base overflow-hidden">
          <AuthProvider authUser={authUser}>{children}</AuthProvider>
        </main>
      </body>
    </html>
  );
};

export default RootLayout;
