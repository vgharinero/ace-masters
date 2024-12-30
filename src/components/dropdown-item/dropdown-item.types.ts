import type { IconVariant } from '@components/icon';
import type { TextColor } from '@constants/colors';

export type DropdownItemProps = {
  label: string;
  onClick: () => void;
  color?: TextColor;
  icon?: IconVariant;
  chevron?: boolean;
};
