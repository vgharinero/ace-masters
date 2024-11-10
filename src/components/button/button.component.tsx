import { Icon, LoadingIcon } from '@ace/components/icon';
import { Typography } from '@ace/components/typography';
import { stringWhen } from '@ace/shared/string';
import type { ButtonProps, ButtonVariant } from './button.types';

const buttonTypesMainClasses: Record<ButtonVariant, string> = {
  primary: 'bg-semantic-primary text-content-oncolor',
  secondary: 'bg-transparent border-[1px] border-semantic-primary text-content-high',
  'no-background': 'bg-transparent text-semantic-primary !px-0 underline underline-offset-[2px]',
};

export const Button = ({
  variant = 'primary',
  label,
  icon,
  iconSize = 20,
  width = 'hugh',
  reduced,
  disabled,
  loading,
  className,
  type = 'button',
  ...props
}: ButtonProps) => (
  <button
    className={`flex justify-center items-center whitespace-nowrap gap-[8px] rounded-[8px] hover:opacity-70 active:opacity-50 disabled:opacity-25 transition-opacity duration-200 ${
      width === 'hugh' ? 'w-fit' : width === 'fill' ? 'w-full' : `${width}`
    } ${buttonTypesMainClasses[variant]} ${reduced ? 'h-[40px]' : 'h-[48px]'} ${
      (icon && !label) || reduced ? 'px-[8px]' : 'px-[16px]'
    } ${stringWhen('!h-[36px]', icon && !label)} ${className ?? ''}`}
    disabled={disabled}
    type={type}
    {...props}
  >
    {loading ? (
      <LoadingIcon />
    ) : (
      icon && <Icon variant={icon} fill={variant !== 'no-background' ? 'inherit' : undefined} size={iconSize} />
    )}
    {label && (
      <Typography variant="low-m" color="inherit" className="transition-none">
        {label}
      </Typography>
    )}
  </button>
);
