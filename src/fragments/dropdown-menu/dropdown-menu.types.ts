import type { DropdownItemProps } from '@components/dropdown-item';
import type { ReactElement, ReactNode } from 'react';

export type DropdownMenuProps = {
  items: DropdownItemProps[];
  width?: `w-[${number}px]`;
  /** Element that opens the menu. Defaults to the "more" icon button. */
  trigger?: ReactElement;
  /** Content below the items, such as a note. */
  footer?: ReactNode;
};
