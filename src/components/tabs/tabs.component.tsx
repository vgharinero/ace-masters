'use client';

import { TabGroupProps, TabProps } from '@ace/components/tabs/tabs.types';
import { stringWhen } from '@ace/shared/string';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Tab = ({ label, href, active }: TabProps) => {
  return (
    <Link
      href={href}
      className={`flex-1 py-4 border-r border-content-oncolor last:border-r-0 text-center text-content-oncolor transition-all ${stringWhen('bg-background-high', active)}`}
    >
      {label}
    </Link>
  );
};

export const TabGroup = ({ tabs }: TabGroupProps) => {
  const pathname = usePathname();

  return (
    <nav className="flex bg-background-mid">
      {tabs.map((props) => (
        <Tab key={props.label} {...props} active={pathname === props.href} />
      ))}
    </nav>
  );
};
