import type { TextColor } from '@ace/constants/colors';
import { iconVariants } from './icon.variants';

export type IconSize = 16 | 20 | 24 | 32 | 48;
export type IconVariant = keyof ReturnType<typeof iconVariants>;

export type IconProps = {
  variant: IconVariant;
  size?: IconSize;
  fill?: TextColor | 'inherit';
};
