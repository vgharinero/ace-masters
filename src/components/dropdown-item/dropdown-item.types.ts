import type { IconVariant } from '@components/icon';
import type { TextColor } from '@constants/colors';
import type { WithModalProps } from '@fragments/modal';

type DropdownItemBaseProps = {
  label: string;
  color?: TextColor;
  icon?: IconVariant;
  chevron?: boolean;
};

export type DropdownItemProps =
  | ({
      withModal: WithModalProps;
      onClick?: never;
    } & DropdownItemBaseProps)
  | ({
      withModal?: never;
      onClick: () => void;
    } & DropdownItemBaseProps);
