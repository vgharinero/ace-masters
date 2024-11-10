import type { TextColor } from '@ace/constants/colors';
import type { HTMLAttributes, PropsWithChildren } from 'react';

export type TypographyVariant =
  | 'low-s'
  | 'low-m'
  | 'low-l'
  | 'mid-m'
  | 'high-xs'
  | 'high-s'
  | 'high-m'
  | 'high-l'
  | 'high-xl';

export type TypographyProps = PropsWithChildren<
  {
    variant?: TypographyVariant;
    color?: TextColor | 'inherit';
  } & HTMLAttributes<HTMLDivElement>
>;
