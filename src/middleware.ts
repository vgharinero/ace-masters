import { PATHS, PUBLIC_PATHS, ROUTES } from '@constants/paths';
import { authConfig } from '@firebase/server.config';
import { authMiddleware, redirectToHome, redirectToLogin } from 'next-firebase-auth-edge';
import { NextRequest, NextResponse } from 'next/server';

export const middleware = async (request: NextRequest) => {
  return authMiddleware(request, {
    loginPath: ROUTES.LOGIN,
    logoutPath: ROUTES.LOGOUT,
    refreshTokenPath: ROUTES.REFRESH_TOKEN,
    debug: authConfig.debug,
    enableMultipleCookies: authConfig.enableMultipleCookies,
    enableCustomToken: authConfig.enableCustomToken,
    apiKey: authConfig.apiKey,
    cookieName: authConfig.cookieName,
    cookieSerializeOptions: authConfig.cookieSerializeOptions,
    cookieSignatureKeys: authConfig.cookieSignatureKeys,
    serviceAccount: authConfig.serviceAccount,
    experimental_enableTokenRefreshOnExpiredKidHeader: authConfig.experimental_enableTokenRefreshOnExpiredKidHeader,
    handleValidToken: async ({}, headers) => {
      if (PUBLIC_PATHS.includes(request.nextUrl.pathname)) {
        return redirectToHome(request, { path: PATHS.TOURNAMENTS });
      }
      return NextResponse.next({
        request: {
          headers,
        },
      });
    },
    handleInvalidToken: async (reason) => {
      console.info('Missing or malformed credentials', { reason });
      return redirectToLogin(request, {
        path: PATHS.LOGIN,
        publicPaths: PUBLIC_PATHS,
      });
    },
    handleError: async (error) => {
      console.error('Unhandled authentication error', { error });
      return redirectToLogin(request, {
        path: PATHS.LOGIN,
        publicPaths: PUBLIC_PATHS,
      });
    },
  });
};

export const config = {
  matcher: ['/', '/((?!_next|favicon.ico|__/auth|__/firebase|api|.*\\.).*)', '/api/login', '/api/logout', '/api/refresh-token'],
};
