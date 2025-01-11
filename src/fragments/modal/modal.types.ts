import type { ReactElement, ReactNode } from 'react';

export type WithModalProps = {
  position: 'center' | 'top' | 'bottom' | 'left' | 'right';
  animated?: 'left_right' | 'right_left' | 'bottom_top' | 'top_bottom';
  closeIcon?: boolean;
  portal?: boolean;
  children?: ReactElement;
  content: ReactNode | ((hideModal: () => void) => ReactNode);
};
