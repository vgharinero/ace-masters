import { Icon } from '@components/icon';
import { Typography } from '@components/typography';
import type { DropdownItemProps } from './dropdown-item.types';

export const DropdownItem = ({ label, onClick, icon, chevron, color = 'text-content-high' }: DropdownItemProps) => (
  <button className="transition-all w-full px-layout-04 py-layout-03 flex justify-between active:bg-background-low" onClick={onClick}>
    <div className="flex gap-layout-02">
      {icon && <Icon variant={icon} />}
      <Typography variant="label" size="M" color={color}>
        {label}
      </Typography>
    </div>
    {chevron && <Icon variant="chevron_right" />}
  </button>
);
