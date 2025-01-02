import type { PropsWithChildren } from 'react';

export type ModalProps = PropsWithChildren<{
  header: string;
  isOpen: boolean;
  showCloseIcon?: boolean;
  setIsTransitioning?: (isTransitioning: boolean) => void;
  handleOnClose: () => void;
}>;

// export type RegularModalProps = ModalProps & {
//   buttons?: {
//     primary: Required<Pick<ButtonProps, 'label'>> & Pick<ButtonProps, 'onClick'>;
//     secondary: Required<Pick<ButtonProps, 'label'>> & Pick<ButtonProps, 'onClick'>;
//   };
// };

// export const isLateralModal = (props: ModalProps): props is LateralModalProps => 'side' in props;

// export type LateralModalProps = ModalProps & {
//   side: 'left' | 'right';
//   closeIcon?: boolean;
// };