'use client';

import { logout } from '@ace/api';
import { Button } from '@ace/components/button';
import { useAuth } from '@ace/contexts/auth';
import { getFirebaseAuth } from '@ace/firebase';
import { signOut } from 'firebase/auth';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useLoadingCallback } from 'react-loading-hook';

const ProfilePage = () => {
  const router = useRouter();
  const { authUser } = useAuth();

  const [hasLoggedOut, setHasLoggedOut] = useState(false);
  const [handleLogout, isLogoutLoading] = useLoadingCallback(async () => {
    const auth = getFirebaseAuth();
    await signOut(auth);
    await logout();

    router.refresh();

    setHasLoggedOut(true);
  });

  // const [handleClaims, isClaimsLoading] = useLoadingCallback(async () => {
  //   const headers: Record<string, string> = {};

  //   // This is optional. Use it if your app supports App Check – https://firebase.google.com/docs/app-check
  //   if (process.env.NEXT_PUBLIC_FIREBASE_APP_CHECK_KEY) {
  //     const appCheckTokenResponse = await getToken(getAppCheck(), false);

  //     headers['X-Firebase-AppCheck'] = appCheckTokenResponse.token;
  //   }

  //   await fetch('/api/custom-claims', {
  //     method: 'POST',
  //     headers,
  //   });

  //   router.refresh();
  // });

  if (!authUser) {
    return null;
  }

  return (
    <>
      <div>{authUser.photoURL && <Image src={authUser.photoURL} alt="user-photo" width="100" height="100" />}</div>
      <div>{authUser.email}</div>
      <Button
        label="Cerrar sesión"
        type="button"
        onClick={handleLogout}
        loading={isLogoutLoading || hasLoggedOut}
        disabled={isLogoutLoading || hasLoggedOut}
      />
    </>
  );
};

export default ProfilePage;
