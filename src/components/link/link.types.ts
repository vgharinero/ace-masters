import type { HTMLAttributes } from 'react';

export type LinkProps = {
  href: string;
  highlight?: boolean;
} & Exclude<HTMLAttributes<HTMLDivElement>, 'onClick'>;
