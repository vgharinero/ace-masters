'use client';

import { Icon } from '@components/icon';
import { Typography } from '@components/typography';
import type { BackgroundColor, TextColor } from '@constants/colors';
import { clsx } from 'clsx';
import type { ButtonProps } from './button.types';

const getButtonBackgroundColor = ({ variant, disabled, danger }: Partial<ButtonProps>): BackgroundColor => {
  switch (variant) {
    case 'primary':
      if (disabled) return 'bg-background-low';
      if (danger) return 'bg-danger-high';
      return 'bg-highlight-high';
    case 'secondary':
      if (disabled) return 'bg-background-low';
      if (danger) return 'bg-danger-low';
      return 'bg-background-low';
  }
  return 'bg-transparent';
};

const getButtonContentColor = ({ variant, disabled, danger }: Partial<ButtonProps>): TextColor => {
  if (disabled) return 'text-content-low';
  switch (variant) {
    case 'primary':
      return 'text-content-on';
    case 'secondary':
    case 'tertiary':
      if (danger) return 'text-danger-high';
      return 'text-highlight-high';
  }
  return 'text-transparent';
};

export const Button = ({ variant = 'primary', disabled, danger, width = 'hug', label, chevron, icon, type = 'button', onClick }: ButtonProps) => {
  if (!label && !icon) throw new Error('Button content unexpected');

  const classes = clsx(
    'flex',
    'items-center',
    'rounded-m',
    'transition-all',
    'selectable',
    width === 'hug' ? 'w-fit' : width === 'fill' ? 'w-[100%]' : width,
    getButtonBackgroundColor({ variant, disabled, danger }),
  );

  const contentClasses = clsx(
    'flex',
    'justify-center',
    'items-center',
    'gap-layout-01',
    'w-[100%]',
    'h-[100%]',
    'py-layout-04',
    icon && !label ? 'px-layout-03' : 'px-layout-06',
  );

  const contentColor = getButtonContentColor({ variant, disabled, danger });

  return (
    <button className={classes} onClick={onClick} disabled={disabled} type={type}>
      <div className={contentClasses}>
        {icon && <Icon variant={icon} fill={contentColor} />}
        {label && (
          <Typography variant="label" size="L" ellipsis color={contentColor}>
            {label}
          </Typography>
        )}
        {chevron && <Icon variant="chevron_down" fill={contentColor} />}
      </div>
    </button>
  );
};

export const SubmitButton = ({ label }: { label: string }) => (
  <footer className="fixed inset-x-0 bottom-0 bg-background-base px-layout-04 pt-layout-03 pb-layout-03-safe border-t-width-m border-low">
    <div className="lg:max-w-[560px] lg:mx-auto">
      <Button width="fill" label={label} type="submit" />
    </div>
  </footer>
);
