'use client';

import { Icon } from '@components/icon';
import { useBackdrop } from '@contexts/backdrop';
import { clsx } from 'clsx';
import { cloneElement, useEffect, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import type { WithModalProps } from './modal.types';

export const WithModal = ({ position, animated, portal = true, content, children, closeIcon }: WithModalProps) => {
  const { showBackdrop, hideBackdrop } = useBackdrop();
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const hideModal = () => {
    setIsOpen(false);
    hideBackdrop();
  };

  const openModal = () => {
    showBackdrop(() => {
      hideModal();
    });
    setIsOpen(true);
  };

  const classes = clsx(
    'z-modal',
    'absolute',
    'transition-all',
    isOpen ? 'duration-700' : 'duration-500',
    !isOpen ? 'pointer-events-none' : 'pointer-events-auto',
    isOpen ? 'opacity-100' : 'opacity-0',
    {
      center: 'absolute-y-centered absolute-x-centered',
      left: 'left-0',
      right: 'right-0',
      top: 'top-0',
      bottom: 'bottom-0',
    }[position],
    animated &&
      (isOpen
        ? {
            left_right: 'translate-x-0',
            right_left: 'translate-x-0',
            bottom_top: 'translate-y-0',
            top_bottom: 'translate-y-0',
          }[animated]
        : {
            left_right: 'translate-x-[-100%]',
            right_left: 'translate-x-[100%]',
            bottom_top: 'translate-y-[100%]',
            top_bottom: 'translate-y-[-100%]',
          }[animated]),
  );

  const modal = (
    <div className={classes}>
      {typeof content === 'function' ? content(hideModal) : content}
      {closeIcon && (
        <div className="absolute top-layout-05 right-layout-04" onClick={hideModal}>
          <Icon variant="cross" size="24" />
        </div>
      )}
    </div>
  );

  return (
    <>
      {children &&
        cloneElement(children, {
          onClick: (event: MouseEvent) => {
            children.props.onClick?.(event);
            setTimeout(openModal, 0);
          },
        })}
      {portal ? (isMounted ? createPortal(modal, document.body) : null) : modal}
    </>
  );
};
