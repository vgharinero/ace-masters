'use client';

import { Header } from '@components/header';
import { Icon } from '@components/icon';
import { clsx } from 'clsx';
import { useEffect, useState } from 'react';
import ReactModal from 'react-modal';
import type { ModalProps } from './modal.types';
import type { Button } from '@components/button';
import type { Typography } from '@components/typography';

// BIG TODO: Remove this component, make it a fragment, use custom logic as with the dropdown menu

// const RegularModal = ({ isOpen, setIsTransitioning, handleOnClose, header, children }: ModalProps) => {
//   const [opacity, setOpacity] = useState('opacity-0');

//   const handleClose = () => {
//     setIsTransitioning?.(true);
//     setOpacity('opacity-0');
//     setTimeout(handleOnClose, 700);
//   };

//   useEffect(() => {
//     if (isOpen) {
//       setTimeout(() => {
//         setIsTransitioning?.(false);
//         setOpacity('opacity-100');
//       }, 0);
//     }
//   }, [isOpen]);

//   const classes = clsx(
//     'outline-0',
//     'bg-background-base-alt',
//     'h-full',
//     'flex',
//     'flex-col',
//     'px-layout-04',
//     'pt-layout-04',
//     'fixed',
//     'inset-x-0',
//     'bottom-0',
//     'z-modal',
//     'transition-[transform]',
//     'duration-700',
//     translateY,
//   );

//   const overlayClasses = clsx('bg-background-overlay', 'transition-opacity', 'duration-700', 'fixed', 'inset-0', opacity);

//   return (
//     <ReactModal
//       isOpen={isOpen}
//       onRequestClose={handleClose}
//       portalClassName="z-modal"
//       className="flex flex-col items-start p-[24px] gap-[24px] max-w-[368px] bg-background-base rounded-[16px]"
//       overlayClassName={`transition-opacity duration-500 fixed inset-0 bg-background-overlay flex justify-center items-center ${opacity}`}
//       shouldCloseOnOverlayClick
//     >
//       {header && <Typography variant="low-l">{header}</Typography>}
//       {children}
//       {buttons && (
//         <div className="w-full flex gap-[8px]">
//           <Button
//             label={buttons.primary.label}
//             onClick={(e) => {
//               handleClose();
//               buttons.primary.onClick?.(e);
//             }}
//             variant="primary"
//             width="fill"
//           />
//           <Button
//             label={buttons.secondary.label}
//             onClick={(e) => {
//               handleClose();
//               buttons.secondary.onClick?.(e);
//             }}
//             variant="secondary"
//           />
//         </div>
//       )}
//     </ReactModal>
//   );
// };

const VerticalModal = ({ isOpen, setIsTransitioning, handleOnClose, header, showCloseIcon, children }: ModalProps) => {
  const [opacity, setOpacity] = useState('opacity-100');
  const [translateY, setTranslateY] = useState('translate-y-[100%]');

  const handleClose = () => {
    setIsTransitioning?.(true);
    setOpacity('opacity-0');
    setTranslateY('translate-y-[100%]');
    setTimeout(handleOnClose, 700);
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        setIsTransitioning?.(false);
        setOpacity('opacity-100');
        setTranslateY('translate-y-0');
      }, 0);
    }
  }, [isOpen]);

  const classes = clsx(
    'outline-0',
    'bg-background-base-alt',
    'h-full',
    'flex',
    'flex-col',
    'px-layout-04',
    'pt-layout-04',
    'fixed',
    'inset-x-0',
    'bottom-0',
    'z-modal',
    'transition-[transform]',
    'duration-700',
    translateY,
  );

  const overlayClasses = clsx('bg-background-overlay', 'transition-opacity', 'duration-700', 'fixed', 'inset-0', opacity);

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={handleClose}
      portalClassName="z-modal"
      className={classes}
      overlayClassName={overlayClasses}
      shouldCloseOnOverlayClick
    >
      <div className="flex items-center justify-between">
        <Header title={header} />
        {/* TODO: Fuck improve the margin */}
        {showCloseIcon && (
          <div className="mb-layout-04" onClick={handleClose}>
            <Icon variant="cross" size="24" />
          </div>
        )}
      </div>
      {children}
    </ReactModal>
  );
};

export const Modal = (props: ModalProps) => {
  if (typeof window !== 'undefined') {
    ReactModal.setAppElement('body');
  }

  return <VerticalModal {...props} />;
};
