import type { IconSize, IconVariant } from '@ace/components/icon';
import type { TypographyVariant } from '@ace/components/typography';
import type { ButtonHTMLAttributes, DetailedHTMLProps } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'no-background';

export type ButtonProps = (
  | {
      label: string;
      textVariant?: TypographyVariant;
      icon?: IconVariant;
      iconSize?: IconSize;
    }
  | {
      label?: string;
      textVariant?: TypographyVariant;
      icon: IconVariant;
      iconSize?: IconSize;
    }
) & {
  width?: 'hugh' | 'fill' | string;
  variant?: ButtonVariant;
  reduced?: boolean;
  disabled?: boolean;
  loading?: boolean;
} & DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>;
