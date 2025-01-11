'use client';

import { Icon } from '@components/icon';
import { Typography } from '@components/typography';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { TabProps } from './tab.types';

export const Tab = ({ label, icon, href }: TabProps) => {
  const pathname = usePathname();
  const active = pathname.includes(href);
  const color = `${active ? 'text-highlight-high' : 'text-content-mid'}` as const; // TODO: use clsx

  return (
    <Link href={href} className={`flex flex-col justify-center items-center flex-1 ${color}`}>
      {icon && <Icon variant={icon} fill={color} />}
      <Typography variant="body" size="S">
        {label}
      </Typography>
    </Link>
  );
};
