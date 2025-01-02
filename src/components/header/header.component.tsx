import { Typography } from '@components/typography';
import type { HeaderProps } from './header.types';

export const Header = ({ children }: HeaderProps) => (
  <header className="mb-layout-04">
    <Typography variant="title" size="S">
      {children}
    </Typography>
  </header>
);
