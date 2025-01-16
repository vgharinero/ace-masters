import { clsx } from 'clsx';

export const getClasses = (error?: boolean, disabled?: boolean) =>
  clsx(
    'w-full',
    'bg-background-base',
    'rounded-m',
    'pl-layout-03',
    'py-layout-04',
    'border-width-m',
    disabled ? 'border-low' : 'border-mid',
    disabled ? 'placeholder:text-content-low' : 'placeholder:text-content-mid',
    disabled ? 'text-content-low' : 'text-content-high',
    error ? 'border-danger-high' : 'focus:border-highlight-high',
    'focus-visible:outline-none', // TODO: review
  );
