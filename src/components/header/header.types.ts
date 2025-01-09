import type { DropdownItemProps } from '@components/dropdown-item';
import type { ReactNode } from 'react';

export type HeaderProps = {
  title: ReactNode;
  subtitle?: ReactNode;
  items?: DropdownItemProps[];
};
