'use client';

import { Button } from '@components/button';
import { LoadingIcon } from '@components/icon';
import { Typography } from '@components/typography';
import { loginWithProvider } from '@firebase/auth/client';
import { useAsync } from '@hooks/useAsync';
import { useRedirectAfterLogin } from '@hooks/useRedirectAfterLogin';
import { useRedirectParam } from '@hooks/useRedirectParam';
import type { LoginPageProps } from './login.types';

export const LoginPage = ({}: LoginPageProps) => {
  const redirect = useRedirectParam();
  const redirectAfterLogin = useRedirectAfterLogin();

  const [handleLogin, hasLogged, isLoginLoading, loginError] = useAsync(async () => {
    await loginWithProvider();
    redirectAfterLogin();
  });

  // const [isRegisterPending, startRegister] = useTransition();

  // const [handleLoginWithGoogle, isGoogleLoading, googleError] = useLoadingCallback(async () => {
  //   setHasLogged(false);

  //   await loginWithProvider();
  //   startRegister(() => registerUserAction());
  // });

  // useEffect(() => {
  //   if (isRegisterPending) return;
  //   redirectAfterLogin();
  //   setHasLogged(true);
  // }, [isRegisterPending, redirectAfterLogin]);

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
      <Button label="Inicia sesión con Google" icon="users" onClick={handleLogin} disabled={isLoginLoading} />
      {loginError && <Typography color="text-danger-high">{loginError.message}</Typography>}
    </>
  );
};
