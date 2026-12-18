import { Typography } from '@components/typography';
import { DropdownMenu } from '@fragments/dropdown-menu';
import type { HeaderProps } from './header.types';

export const Header = ({ title, subtitle, items, action }: HeaderProps) => (
  <header className="flex w-full mb-layout-04 justify-between items-center">
    <div className="flex flex-col gap-layout-01">
      <Typography variant="title" size="S">
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body" size="M" color="text-content-mid">
          {subtitle}
        </Typography>
      )}
    </div>
    {items ? <DropdownMenu items={items} /> : action}
  </header>
);
