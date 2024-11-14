import type { TextColor } from '@constants/colors';
import type { PropsWithChildren } from 'react';

export type TypographyVariant = 'body' | 'label' | 'title';

export type TypographySize = 'S' | 'M' | 'L';

export type TypographyProps = PropsWithChildren<{
  variant?: TypographyVariant;
  size?: TypographySize;
  color?: TextColor;
  ellipsis?: boolean;
  selectable?: boolean;
}>;
