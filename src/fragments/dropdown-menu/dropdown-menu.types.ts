import type { DropdownItemProps } from '@components/dropdown-item';
import type { ReactElement } from 'react';

export type DropdownMenuProps = {
  items: DropdownItemProps[];
  width?: `w-[${number}px]`;
  /** Element that opens the menu. Defaults to the "more" icon button. */
  trigger?: ReactElement;
};
