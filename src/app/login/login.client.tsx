'use client';

import { Button } from '@components/button';
import { loginWithProvider } from '@firebase/auth/client';
import { useAsync } from '@hooks/useAsync';
import { useRedirectAfterLogin } from '@hooks/useRedirectAfterLogin';

export const LoginClient = () => {
  const redirectAfterLogin = useRedirectAfterLogin();

  const [handleLogin, , isLoginLoading] = useAsync(async () => {
    await loginWithProvider();
    redirectAfterLogin();
  });

  return <Button label="Iniciar sesión con Google" onClick={handleLogin} disabled={isLoginLoading} width="fill" />;
};
