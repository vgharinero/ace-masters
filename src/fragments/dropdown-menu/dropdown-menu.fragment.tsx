import { DropdownItem } from '@components/dropdown-item';
import { clsx } from 'clsx';
import type { DropdownMenuProps } from './dropdown-menu.types';

export const DropdownMenu = ({ items, isOpen, onClose, width }: DropdownMenuProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed left-0 right-0 z-10">
      <div
        className={clsx(
          'absolute',
          'right-layout-02',
          'bg-background-base',
          'flex',
          'flex-col',
          'rounded-m',
          'py-layout-02',
          'border-width-m',
          'border-low',
          'z-50',
          width,
        )}
      >
        {items.map((props) => (
          <DropdownItem key={props.label} {...props} />
        ))}
      </div>
      <div className="fixed top-0 bottom-0 left-0 right-0 backdrop-blur-sm" onClick={onClose} />
    </div>
  );
};
