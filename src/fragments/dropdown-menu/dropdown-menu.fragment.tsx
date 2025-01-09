'use client';

import { Button } from '@components/button';
import { DropdownItem } from '@components/dropdown-item';
import { useBackdrop } from '@contexts/backdrop';
import { clsx } from 'clsx';
import { useState } from 'react';
import type { DropdownMenuProps } from './dropdown-menu.types';

export const DropdownMenu = ({ items, width }: DropdownMenuProps) => {
  const { showBackdrop, hideBackdrop } = useBackdrop();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleShow = () => {
    showBackdrop(() => {
      setIsMenuOpen(false);
      hideBackdrop();
    });
    setIsMenuOpen(true);
  };

  const handleHide = () => {
    setIsMenuOpen(false);
    hideBackdrop();
  };

  return (
    <div className="relative z-dropdown">
      <Button variant="tertiary" icon="more" onClick={handleShow} />
      {isMenuOpen && (
        <div
          className={clsx(
            'absolute',
            'right-0',
            'bg-background-base',
            'flex',
            'flex-col',
            'rounded-m',
            'py-layout-02',
            'border-width-m',
            'border-low',
            width || 'w-[180px]',
          )}
          onClick={handleHide}
        >
          {items.map((props) => (
            <DropdownItem key={props.label} {...props} />
          ))}
        </div>
      )}
    </div>
  );
};
