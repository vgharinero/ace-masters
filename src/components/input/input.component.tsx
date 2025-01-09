'use client';

import { Icon, type IconVariant } from '@components/icon';
import { Typography } from '@components/typography';
import { clsx } from 'clsx';
import { useRef, type ReactElement } from 'react';
import type { InputProps } from './input.types';
import { register } from 'module';

const getClasses = ({ error, disabled }: Partial<InputProps<any>>) =>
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

const getVariantIcon = ({ variant }: Partial<InputProps<any>>): Optional<IconVariant> => {
  switch (variant) {
    case 'select':
      return 'chevron_down';
    case 'password':
      return 'eye_on';
    case 'search':
      return 'search';
  }
};

const getInputContent = <S,>(props: InputProps<S>) => {
  switch (props.variant) {
    case 'text-field':
    case 'password':
    case 'search':
      return <TextField {...props} />;
    case 'select':
      return <Select {...props} />;
    case 'text-area':
      return <TextArea {...props} />;
  }
};

const TextField = <S,>({ name, register, placeholder, variant, error, disabled, required }: InputProps<S>) => {
  const classes = getClasses({ error, disabled });
  const icon = getVariantIcon({ variant });

  return (
    <>
      <input
        {...register?.(name)}
        name={name}
        className={clsx(classes, icon ? 'pr-layout-08' : 'pr-layout-03')}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        type={variant === 'password' ? 'password' : 'text'}
      />
      {icon && (
        <div className="absolute right-layout-03">
          <Icon variant={icon} fill={disabled ? 'text-content-low' : 'text-content-mid'} />
        </div>
      )}
    </>
  );
};

const Select = <S,>({}: InputProps<S>) => {
  return <div>To be done</div>;
};

const TextArea = <S,>({ name, register, placeholder, error, disabled, required }: InputProps<S>) => {
  const classes = getClasses({ error, disabled });
  const ref = useRef<HTMLTextAreaElement>(null);

  const handleInput = () => {
    const textarea = ref.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight + 2}px`;
    }
  };

  return (
    <textarea
      {...register?.(name)}
      name={name}
      ref={ref}
      className={classes}
      onChange={handleInput}
      placeholder={placeholder}
      disabled={disabled}
      required={required}
    />
  );
};

export const Input = <S,>({
  register,
  name,
  placeholder,
  variant = 'text-field',
  label,
  helper,
  error,
  disabled,
  required,
}: InputProps<S>): ReactElement<InputProps<S>> => {
  const content = getInputContent({ register, name, placeholder, variant, error, disabled, required });
  const color = disabled ? 'text-content-low' : 'text-content-mid';

  return (
    <div className="flex flex-col gap-layout-01">
      {label && (
        <label htmlFor={name}>
          <Typography variant="body" size="S" color={color}>
            {label}
          </Typography>
        </label>
      )}
      <div className="w-full relative flex items-center">{content}</div>
      {helper && (
        <Typography variant="body" size="S" color={error ? 'text-danger-high' : color}>
          {helper}
        </Typography>
      )}
    </div>
  );
};
