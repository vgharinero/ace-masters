'use client';

import { Toast } from '@components/toast';
import { BUILD_ID } from '@constants/version';
import { useEffect, useState } from 'react';

/** Asks whether the server runs a newer deployment than this page. Any failure (offline, signed out) means no. */
const isOutdated = async () => {
  try {
    const response = await fetch('/api/version', { cache: 'no-store' });
    if (!response.ok) return false;
    const { build } = await response.json();
    return typeof build === 'string' && build !== BUILD_ID;
  } catch {
    return false;
  }
};

/**
 * An installed app can stay open for days, running the code of an older deployment, whose Server
 * Actions the server no longer knows. Checks each time the player comes back to the app, and when
 * a Server Action fails for that reason, then offers to reload.
 */
export const UpdateNotice = () => {
  const [outdated, setOutdated] = useState(false);

  useEffect(() => {
    const check = async () => {
      if (document.visibilityState === 'visible' && (await isOutdated())) setOutdated(true);
    };
    const onRejection = (event: PromiseRejectionEvent) => {
      if (String(event.reason?.message ?? event.reason).includes('Server Action')) check();
    };
    document.addEventListener('visibilitychange', check);
    window.addEventListener('unhandledrejection', onRejection);
    return () => {
      document.removeEventListener('visibilitychange', check);
      window.removeEventListener('unhandledrejection', onRejection);
    };
  }, []);

  if (!outdated) return null;

  return (
    <div className="absolute inset-x-0 bottom-full px-layout-04 pb-layout-03 lg:inset-x-auto lg:left-full lg:bottom-layout-05 lg:w-[400px] lg:px-layout-05 lg:pb-0">
      <Toast message="Hay una versión nueva" action={{ label: 'Recargar', onClick: () => window.location.reload() }} />
    </div>
  );
};
