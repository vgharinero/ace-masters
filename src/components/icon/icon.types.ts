import type { TextColor } from '@constants/colors';
import { keys } from '@shared/object';
import { z } from 'zod';
import { buildIconVariant, ICON_SIZE_THICKNESSES_MAP } from './icon.constants';

export const IconVariantSchema = z.enum(keys(buildIconVariant()));

export type IconVariant = z.infer<typeof IconVariantSchema>;
export type IconSize = keyof typeof ICON_SIZE_THICKNESSES_MAP;

export type IconProps = {
  variant: IconVariant;
  size?: IconSize;
  fill?: TextColor | 'inherit';
};
