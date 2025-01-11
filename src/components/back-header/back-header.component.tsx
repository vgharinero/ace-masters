'use client';

import { Icon } from '@components/icon';
import { Typography } from '@components/typography';
import { useRouter } from 'next/navigation';
import type { BackHeaderProps } from './back-header.types';

export const BackHeader = ({ defaultRoute }: BackHeaderProps) => {
  const router = useRouter();
  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(defaultRoute);
    }
  };

  return (
    <header className="flex gap-layout-00 mb-layout-04" onClick={handleBack}>
      <Icon variant="chevron_left" fill="text-highlight-high" />
      <Typography variant="label" size="M" color="text-highlight-high">
        Atrás
      </Typography>
    </header>
  );
};
