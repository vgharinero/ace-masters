import type { IconProps, IconSize } from './icon.types';
import { iconVariants } from './icon.variants';

const thicknesses: Record<IconSize, string> = {
  16: '1.2',
  20: '1.5',
  24: '1.5',
  32: '1.5',
  48: '2',
};

export const Icon = ({ variant: type, size = 20, fill = 'text-content-high' }: IconProps) => {
  return (
    <div className={`${fill}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" xmlns="http://www.w3.org/2000/svg">
        {iconVariants(thicknesses[size])[type]}
      </svg>
    </div>
  );
};

export const LoadingIcon = () => <div className="dots-loader brightness-0 opacity-60" />;
