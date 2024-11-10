'use client';

import { loginWithCredential } from '@ace/api';
import { Button } from '@ace/components/button';
import { LoadingIcon } from '@ace/components/icon';
import { Typography } from '@ace/components/typography';
import { getFirebaseAuth } from '@ace/firebase';
import { getGoogleProvider, loginWithProvider } from '@ace/firebase/auth';
import { useRedirectAfterLogin } from '@ace/hooks/useRedirectAfterLogin';
import { useRedirectParam } from '@ace/hooks/useRedirectParam';
import { type UserCredential } from 'firebase/auth';
import { useCallback, useState } from 'react';
import { useLoadingCallback } from 'react-loading-hook';
import type { LoginPageProps } from './login.types';

export const LoginPage = ({}: LoginPageProps) => {
  const [hasLogged, setHasLogged] = useState(false);
  const redirect = useRedirectParam();
  const redirectAfterLogin = useRedirectAfterLogin();

  const handleLogin = useCallback(
    async (credential: UserCredential) => {
      await loginWithCredential(credential);
      redirectAfterLogin();
    },
    [redirectAfterLogin],
  );

  const [handleLoginWithGoogle, isGoogleLoading, googleError] = useLoadingCallback(async () => {
    setHasLogged(false);

    const auth = getFirebaseAuth();
    await handleLogin(await loginWithProvider(auth, getGoogleProvider(auth)));

    setHasLogged(true);
  });

  return (
    <>
      {hasLogged && (
        <div className="flex items-center mb-2 gap-1">
          <span>
            Redirigiendo a <strong>{redirect || '/'}</strong>
          </span>
          <LoadingIcon />
        </div>
      )}
      <Button
        label="Inicia sesión con Google"
        icon="user"
        onClick={handleLoginWithGoogle}
        loading={isGoogleLoading}
        disabled={isGoogleLoading}
      />
      {googleError && <Typography color="text-semantic-danger">{googleError.message}</Typography>}
    </>
  );
};
