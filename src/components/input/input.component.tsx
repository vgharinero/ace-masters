'use client';

import { Icon, type IconVariant } from '@components/icon';
import { Typography } from '@components/typography';
import { clsx } from 'clsx';
import { useRef } from 'react';
import type { InputProps } from './input.types';

// export const Input = ({ name, placeholder, type = 'text', width = 'fill', label, helper, error, disabled, required }: InputProps) => (
//   <div className={`flex flex-col gap-[4px] text-content-high ${width === 'fill' ? 'w-full' : `${width}px`} ${disabled ? 'opacity-25' : ''}`}>
//     <label htmlFor={name}>{label}</label>
//     <input
//       name={name}
//       type={type}
//       placeholder={placeholder}
//       className={`min-w-[156px] h-[48px] rounded-[8px] px-[16px] border-[1px] outline-none disabled:opacity-25 ${
//         error ? 'border-semantic-danger' : 'border-background-low focus-within:border-semantic-primary'
//       }`}
//       required={required}
//     />
//     {helper && <div className={`${error ? 'text-semantic-danger' : 'text-content-mid'}`}>{helper}</div>}
//   </div>
// );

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

const getInputContent = ({ register, name, placeholder, variant, error, disabled, required }: InputProps<S>) => {
  const classes = getClasses({ error, disabled });

  switch (variant) {
    case 'text-field':
    case 'password':
    case 'search':
      const icon = getVariantIcon({ variant });
      return (
        <>
          <input
            {...register(name)}
            name={name}
            className={clsx(classes, icon ? 'pr-layout-08' : 'pr-layout-03')}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
          />
          {icon && (
            <div className="absolute right-layout-03">
              <Icon variant={icon} fill={disabled ? 'text-content-low' : 'text-content-mid'} />
            </div>
          )}
        </>
      );
    case 'select':
      return <Select />;
    case 'text-area':
      return <TextArea name={name} placeholder={placeholder} disabled={disabled} required={required} />;
  }
};

const Select = () => {
  return <div>To be done</div>;
};

const TextArea = ({ name, placeholder, error, disabled, required }: InputProps) => {
  const classes = getClasses({ error, disabled });
  const ref = useRef<HTMLTextAreaElement>(null);

  const handleInput = () => {
    const textarea = ref.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight + 2}px`;
    }
  };

  return <textarea name={name} ref={ref} className={classes} onChange={handleInput} placeholder={placeholder} disabled={disabled} required={required} />;
};

export const Input = <S>({ register, name, placeholder, variant = 'text-field', label, helper, error, disabled, required }: InputProps<S>) => {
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
