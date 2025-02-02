import type { ReactElement } from 'react';

export type SlidesProps = {
  slides: ReactElement[];
  onIndexChange?: (index: number) => void;
  parentIndex?: number;
  onClick?: () => void;
  clearfix?: boolean;
};
