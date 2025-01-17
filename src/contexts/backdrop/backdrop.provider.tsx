'use client';

import { BackdropContext } from '@contexts/backdrop/backdrop.context';
import { clsx } from 'clsx';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type FC, type PropsWithChildren } from 'react';

export const BackdropProvider: FC<PropsWithChildren> = ({ children }) => {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);
  const [isOverlayVisible, setIsOverlayVisible] = useState(true);
  const [onClickHandler, setOnClickHandler] = useState<Optional<Function>>();

  useEffect(() => {
    setIsOverlayVisible(false);
  }, [pathname]);

  const showBackdrop = (isOverlayVisible: boolean, onClick?: () => void) => {
    setIsOverlayVisible(isOverlayVisible);
    setOnClickHandler(() => onClick);
    setIsVisible(true);
  };

  const hideBackdrop = () => {
    setOnClickHandler(undefined);
    setIsVisible(false);
  };

  return (
    <BackdropContext.Provider value={{ showBackdrop, hideBackdrop }}>
      {children}
      <div
        className={clsx(
          'transition-opacity',
          'duration-300',
          'fixed',
          'inset-0',
          'z-backdrop',
          isOverlayVisible && 'bg-background-overlay',
          !isVisible ? 'pointer-events-none' : 'pointer-events-auto',
          isVisible ? 'opacity-100' : 'opacity-0',
        )}
        onClick={() => {
          onClickHandler?.();
          hideBackdrop();
        }}
      />
    </BackdropContext.Provider>
  );
};
