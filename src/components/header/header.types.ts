import type { DropdownItemProps } from '@components/dropdown-item';
import type { ReactNode } from 'react';

export type HeaderProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  items?: DropdownItemProps[];
  /** Content on the right side, used when there is no dropdown menu. */
  action?: ReactNode;
};
