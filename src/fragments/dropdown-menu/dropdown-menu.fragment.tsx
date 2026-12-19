'use client';

import { Button } from '@components/button';
import { DropdownItem } from '@components/dropdown-item';
import { WithModal } from '@fragments/modal';
import { clsx } from 'clsx';
import type { DropdownMenuProps } from './dropdown-menu.types';

// Should not withModal be handled in child?
// This will force to use client in child but...
export const DropdownMenu = ({ items, width, trigger, footer }: DropdownMenuProps) => {
  return (
    <div className="relative">
      <WithModal
        portal={false}
        showBackdrop={false}
        position={['right-0']}
        content={(hideModal) => (
          <div
            className={clsx('flex', 'flex-col', 'py-layout-02', 'bg-background-base', 'border-width-m', 'border-low', 'rounded-m', width || 'w-[180px]')}
            onClick={(event) => {
              event?.stopPropagation();
              hideModal();
            }}
          >
            {items.map(({ ...props }) => {
              const item = <DropdownItem key={props.label} {...props} />;
              return props.withModal ? (
                <WithModal key={props.label} {...props.withModal}>
                  {item}
                </WithModal>
              ) : (
                item
              );
            })}
            {footer && <div className="px-layout-04 pt-layout-03 pb-layout-01 mt-layout-02 border-t-width-m border-low">{footer}</div>}
          </div>
        )}
      >
        {trigger ?? <Button variant="tertiary" icon="more" />}
      </WithModal>
    </div>
  );
};
