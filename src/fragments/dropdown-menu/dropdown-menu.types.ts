import type { DropdownItemProps } from '@components/dropdown-item';

export type DropdownMenuProps = {
  items: DropdownItemProps[];
  isOpen: boolean;
  onClose: () => void;
  width?: `w-[${number}px]`;
};
