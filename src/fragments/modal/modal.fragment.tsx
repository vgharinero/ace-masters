'use client';

import { Icon } from '@components/icon';
import { clsx } from 'clsx';
import { cloneElement, lazy, Suspense, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import type { WithModalProps } from './modal.types';

let openModals = 0;

export const WithModal = ({ position, animated, portal = true, showBackdrop = true, content, children, closeIcon, resetOnClose = false }: WithModalProps) => {
  const [isMounted, setIsMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isBackdropVisible, setIsBackdropVisible] = useState(false);
  const [renderKey, setRenderKey] = useState(0);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const hideModal = () => {
    if (!isOpen) return;
    openModals--;
    setIsOpen(false);
    setIsBackdropVisible(false);
  };

  const openModal = () => {
    if (isOpen) return;
    openModals++;
    setIsBackdropVisible(true);
    setIsOpen(true);
    if (resetOnClose) {
      setRenderKey((prev) => prev + 1);
    }
  };

  const LazyContent = lazy(() => Promise.resolve({ default: () => (typeof content === 'function' ? content(hideModal) : content) }));

  const classes = clsx(
    'absolute',
    'transition-all',
    isOpen ? 'duration-700' : 'duration-500',
    isOpen ? 'pointer-events-auto' : 'pointer-events-none',
    isOpen ? 'opacity-100' : 'opacity-0',
    position,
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
    <>
      <div
        className={clsx(
          'transition-opacity',
          'duration-300',
          'fixed',
          'inset-0',
          showBackdrop && 'bg-background-overlay',
          isBackdropVisible ? 'pointer-events-auto' : 'pointer-events-none',
          isBackdropVisible ? 'opacity-100' : 'opacity-0',
        )}
        style={{ zIndex: 60 + openModals + 1 }}
        onClick={hideModal}
      />
      <div className={classes} style={{ zIndex: 60 + openModals + 2 }}>
        <Suspense>
          {' '}
          {/* TODO: loading? */}
          <LazyContent key={resetOnClose ? renderKey : undefined} />
        </Suspense>
        {closeIcon && (
          <div className="absolute top-layout-05 right-layout-04" onClick={hideModal}>
            <Icon variant="cross" size="24" />
          </div>
        )}
      </div>
    </>
  );

  return (
    <>
      {children &&
        cloneElement(children, {
          onClick: () => setTimeout(openModal, 10),
        })}
      {portal ? (isMounted ? createPortal(modal, document.body) : null) : modal}
    </>
  );
};
