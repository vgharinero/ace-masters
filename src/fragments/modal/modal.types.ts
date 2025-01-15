import type { ReactElement, ReactNode } from 'react';

export type WithModalProps = {
  position: ('absolute-x-centered' | 'absolute-y-centered' | `top-${string}` | `bottom-${string}` | `left-${string}` | `right-${string}`)[];
  animated?: 'left_right' | 'right_left' | 'bottom_top' | 'top_bottom';
  closeIcon?: boolean;
  isBackdropVisible?: boolean;
  portal?: boolean;
  children?: ReactElement;
  content: ReactNode | ((hideModal: () => void) => ReactNode);
};
