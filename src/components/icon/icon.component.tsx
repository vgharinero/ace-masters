import { buildIconVariant, DEFAULT_ICON_SIZE, ICON_SIZE_THICKNESSES_MAP } from './icon.constants';
import type { IconProps } from './icon.types';

export const Icon = ({ variant, size = DEFAULT_ICON_SIZE, fill = 'text-content-high' }: IconProps) => {
  return (
    <div className={`${fill}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" xmlns="http://www.w3.org/2000/svg">
        {buildIconVariant(ICON_SIZE_THICKNESSES_MAP[size])[variant]}
      </svg>
    </div>
  );
};

export const LoadingIcon = () => <div className="dots-loader brightness-0 opacity-60" />;
