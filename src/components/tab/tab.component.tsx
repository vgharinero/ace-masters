'use client';

import { Icon } from '@components/icon';
import { Link } from '@components/link';
import { Typography } from '@components/typography';
import type { TabProps } from './tab.types';

export const Tab = ({ label, icon, href }: TabProps) => (
  <Link href={href} className="flex flex-col justify-center items-center flex-1 lg:flex-none lg:gap-layout-01" highlight>
    {icon && <Icon variant={icon} fill="inherit" />}
    <Typography variant="body" size="S">
      {label}
    </Typography>
  </Link>
);
