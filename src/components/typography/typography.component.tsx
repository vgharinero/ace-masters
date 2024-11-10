import type { TypographyProps, TypographyVariant } from './typography.types';

export const typographyVariants: Record<TypographyVariant, string> = {
  'low-s': 'text-[14px] font-normal leading-[20px] -tracking-[0.4px]',
  'low-m': 'text-[16px] font-normal leading-[22px] -tracking-[0.4px]',
  'low-l': 'text-[20px] font-normal leading-[26px] -tracking-[0.2px]',
  'mid-m': 'text-[16px] font-medium leading-[22px] -tracking-[0.4px]',
  'high-xs': 'text-[24px] font-normal leading-[30px] -tracking-[1px]',
  'high-s': 'text-[36px] font-normal leading-[40px] -tracking-[1px]',
  'high-m': 'text-[48px] font-normal leading-[56px] -tracking-[2px]',
  'high-l': 'text-[56px] font-normal leading-[62px] -tracking-[2px]',
  'high-xl': 'text-[64px] font-normal leading-[68px] -tracking-[3.6px]',
};

export const Typography = ({
  variant = 'low-l',
  color = 'text-content-high',
  children,
  className,
  ...props
}: TypographyProps) => (
  <div className={`w-fit ${typographyVariants[variant]} ${color} ${className}`} {...props}>
    {children}
  </div>
);
