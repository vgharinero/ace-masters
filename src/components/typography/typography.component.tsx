import { clsx } from 'clsx';
import type { TypographyProps, TypographySize, TypographyVariant } from './typography.types';

const getFontWeight = (variant: TypographyVariant) =>
  ({
    body: 'font-typography-body',
    label: 'font-typography-label',
    title: 'font-typography-title',
  })[variant];

const getFontSize = (variant: TypographyVariant, size: TypographySize) =>
  ({
    body: {
      S: 'text-typography-body-s',
      M: 'text-typography-body-m',
      L: 'text-typography-body-l',
    },
    label: {
      S: 'text-typography-label-s',
      M: 'text-typography-label-m',
      L: 'text-typography-label-l',
    },
    title: {
      S: 'text-typography-title-s',
      M: 'text-typography-title-m',
      L: 'text-typography-title-l',
    },
  })[variant][size];

export const Typography = ({ variant = 'body', size = 'L', color, ellipsis, selectable = false, children }: TypographyProps) => {
  const classes = clsx(
    'w-fit',
    ellipsis && 'whitespace-nowrap overflow-hidden text-ellipsis',
    !selectable && 'select-none',
    getFontWeight(variant),
    getFontSize(variant, size),
    color,
  );

  return <div className={classes}>{children}</div>;
};
