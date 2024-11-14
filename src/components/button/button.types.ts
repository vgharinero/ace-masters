import type { IconVariant } from '@components/icon';
import type { ButtonHTMLAttributes } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary';
export type ButtonWidthVariant = 'hug' | 'fill' | `w-[${number}px]`;

type BaseButtonProps = {
  variant?: ButtonVariant;
  width?: ButtonWidthVariant;
  disabled?: boolean;
  danger?: boolean;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
};

export type ButtonProps =
  | ({
      label: string;
      icon?: IconVariant;
      chevron?: boolean;
    } & BaseButtonProps)
  | ({
      label?: string;
      icon: IconVariant;
      chevron?: never;
    } & BaseButtonProps);
