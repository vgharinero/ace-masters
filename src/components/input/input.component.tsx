import { Icon, type IconVariant } from '@components/icon';
import { Typography } from '@components/typography';
import { clsx } from 'clsx';
import { type ReactElement } from 'react';
import type { InputProps } from './input.types';
import { getClasses } from './input.utilities';
import { TextArea } from './textarea.component';

const getVariantIcon = ({ variant }: Partial<InputProps<never>>): Optional<IconVariant> => {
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
    case 'select':
      return <Select {...props} />;
    case 'text-area':
      return <TextArea {...props} />;
  }

  return <TextField {...props} />;
};

const TextField = <S,>({ name, register, placeholder, variant, error, disabled, required }: InputProps<S>) => {
  const classes = getClasses(error, disabled);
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

export const Input = <S,>(props: InputProps<S>): ReactElement<InputProps<S>> => {
  const content = getInputContent(props);
  const color = props.disabled ? 'text-content-low' : 'text-content-mid';

  return (
    <div className="flex flex-col gap-layout-01">
      {props.label && (
        <label htmlFor={props.name}>
          <Typography variant="body" size="S" color={color}>
            {props.label}
          </Typography>
        </label>
      )}
      <div className="w-full relative flex items-center">{content}</div>
      {props.helper && (
        <Typography variant="body" size="S" color={props.error ? 'text-danger-high' : color}>
          {props.helper}
        </Typography>
      )}
    </div>
  );
};
